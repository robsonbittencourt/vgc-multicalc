import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { limitlessPasteId, publishLimitlessTeams } from "../lambda/meta/publish-limitless.mjs"
import { memoryStore } from "./fixtures/memory-store.mjs"

const member = overrides => ({ base: "Charizard", item: "Charizardite Y", ability: "Blaze", nature: "Timid", moves: ["Heat Wave", "Protect"], ...overrides })
const team = overrides => ({ id: "t1/ana", event: "🍋Alpensee  𝗧𝗼𝘂𝗿 #88", players: 51, player: "ana", playerName: "Ana ⭐", placement: 1, date: "2026-12-20", members: [member()], ...overrides })

function memoryPastes({ entries = {}, index = [], conflicts = 0 } = {}) {
  const state = { pastes: {}, entries, index, cacheControl: null }

  return {
    state,
    putIfAbsent: async (id, paste, cacheControl) => {
      state.pastes[id] ??= paste
      state.cacheControl = cacheControl
    },
    putEntryIfAbsent: async (id, entry) => {
      if (state.entries[id]) return false

      state.entries[id] = entry

      return true
    },
    getEntry: async id => state.entries[id],
    getIndex: async () => ({ index: state.index, version: "v" }),
    replaceIndex: async (_, next) => {
      if (conflicts-- > 0) return false

      state.index = next

      return true
    }
  }
}

function setup(options) {
  const store = memoryStore()
  const pastes = memoryPastes(options)
  const publish = (limitless, own = []) => publishLimitlessTeams({ store, pastes, regulation: "M-D", limitless, own })

  return { store, state: pastes.state, publish }
}

describe("publishLimitlessTeams", () => {
  it("should save the paste, the record and the list entry of a team", async () => {
    const { store, state, publish } = setup()
    const id = limitlessPasteId("t1/ana")

    const result = await publish([team()])

    const name = "Ana's Alpensee Tour #88 Champion Team"
    const members = [{ name: "Charizard", item: "Charizardite Y" }]

    assert.deepEqual(result, { tournaments: 1, teams: 1 })
    assert.deepEqual(state.pastes[id], {
      kind: "team",
      version: 1,
      useSpsMode: true,
      showdown: "Charizard @ Charizardite Y\nAbility: Blaze\nLevel: 50\nTimid Nature\n- Heat Wave\n- Protect",
      name,
      source: "community-team",
      createdAt: "2026-12-20T00:00:00.000Z"
    })
    assert.equal(state.cacheControl, "public, max-age=86400")
    assert.match(state.entries[id].tokenHash, /^[0-9a-f]{64}$/)
    assert.equal(state.entries[id].source, "limitless")
    assert.deepEqual(state.index, [
      {
        id,
        pasteId: id,
        description: name,
        player: "Ana",
        regulation: "M-D",
        date: "2026-12-20T00:00:00.000Z",
        hasSps: false,
        members,
        source: "community",
        event: "Alpensee Tour #88",
        placement: "Champion",
        origin: "limitless"
      }
    ])
    assert.deepEqual(store.files["meta/limitless/published.json"], { t1: "Alpensee Tour #88" })
  })

  it("should leave out small tournaments, players who dropped, unknown Pokémon and teams already listed", async () => {
    const { store, state, publish } = setup()
    const listed = { player: "Bianca", event: "Alpensee Tour (Reg M-D) #88", placement: "2nd", members: [member()] }
    const withoutEvent = { player: "Eva", event: null, placement: null, members: [member()] }

    const result = await publish(
      [team({ players: 50 }), team({ id: "t1/leo", placement: null }), team({ id: "t1/rui", members: [member({ base: null })] }), team({ id: "t1/bia", playerName: "bia", placement: 2 }), team({ id: "t1/eva", playerName: "Eva", placement: 3 })],
      [listed, withoutEvent]
    )

    assert.deepEqual(result, { tournaments: 1, teams: 1 })
    assert.deepEqual(
      state.index.map(({ player }) => player),
      ["Eva"]
    )
    assert.deepEqual(Object.keys(store.files), ["meta/limitless/published.json"])
  })

  it("should not touch the list when there is nothing new", async () => {
    const { state, publish } = setup({ index: ["old"] })
    await publish([team()])
    const listAfterFirst = state.index

    const result = await publish([team()])

    assert.deepEqual(result, { tournaments: 0, teams: 0 })
    assert.equal(state.index, listAfterFirst)
  })

  it("should not duplicate teams nor bring back a hidden one when a failed run is repeated", async () => {
    const { store, state, publish } = setup({ conflicts: 5 })
    const teams = [team(), team({ id: "t1/bia", player: "bia", playerName: "Bia", placement: 2 })]

    await assert.rejects(publish(teams), { message: "The list of teams kept changing" })
    assert.equal(store.files["meta/limitless/published.json"], undefined)
    state.entries[limitlessPasteId("t1/ana")].hidden = true

    const result = await publish(teams)

    assert.deepEqual(result, { tournaments: 1, teams: 1 })
    assert.equal(Object.keys(state.entries).length, 2)
    assert.deepEqual(
      state.index.map(({ player }) => player),
      ["Bia"]
    )
  })

  it("should tell tournaments with the same name apart by their date", async () => {
    const { store, publish } = setup()
    await publish([team({ event: "Weekly" })])

    await publish([team({ id: "t2/ana", event: "WEEKLY 🏆", date: "2026-12-27" }), team({ id: "t2/bia", event: "WEEKLY 🏆", date: "2026-12-27" })])

    assert.deepEqual(store.files["meta/limitless/published.json"], { t1: "Weekly", t2: "WEEKLY (2026-12-27)" })
  })

  for (const [placement, label, result] of [
    [2, "2nd", "Runner Up"],
    [3, "3rd", "Top 4"],
    [8, "8th", "Top 8"],
    [11, "11th", "Top 16"],
    [21, "21st", "Top 32"],
    [112, "112th", "Top 128"]
  ]) {
    it(`should label place ${placement} as ${label} and ${result}`, async () => {
      const { state, publish } = setup()

      await publish([team({ event: "Cup", placement })])

      assert.equal(state.index[0].placement, label)
      assert.equal(state.index[0].description, `Ana's Cup ${result} Team`)
    })
  }

  it("should drop the event from a name that would be too long and fill in what the tournament does not inform", async () => {
    const { state, publish } = setup()

    await publish([team({ event: "E".repeat(90), playerName: "⭐", members: [member({ item: null, ability: null, nature: null, moves: [] })] })])

    assert.equal(state.index[0].description, "ana's Champion Team")
    assert.equal(Object.values(state.pastes)[0].showdown, "Charizard\nLevel: 50")
  })
})

describe("limitlessPasteId", () => {
  it("should always give the same valid id to the same team", () => {
    assert.match(limitlessPasteId("t1/ana"), /^[0-9A-Za-z]{10}$/)
    assert.equal(limitlessPasteId("t1/ana"), limitlessPasteId("t1/ana"))
    assert.notEqual(limitlessPasteId("t1/ana"), limitlessPasteId("t2/ana"))
  })
})
