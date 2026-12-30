import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { unpackOpeningTeams, unpackTeams } from "../lambda/team-list.mjs"
import { buildTeamLists } from "../lambda/team-lists-job.mjs"
import { gameData } from "./fixtures/meta-game-data.mjs"

const KEY = "api/teams/index/m-d.json"
const NOW = Date.UTC(2026, 11, 26)
const DAY = 86400000

function team(number, overrides = {}) {
  const pasteId = `paste${String(number).padStart(5, "0")}`

  return {
    id: pasteId,
    pasteId,
    description: `Player ${number}'s Team`,
    player: `Player ${number}`,
    regulation: "M-D",
    date: new Date(Date.UTC(2026, 0, 1 + number)).toISOString(),
    hasSps: false,
    members: [{ name: "Pelipper", item: "Damp Rock" }],
    ...overrides
  }
}

function memoryStore(...indexes) {
  const lists = new Map()
  const parts = new Map()
  const written = []
  let reads = 0

  return {
    lists,
    parts,
    written,
    async readIndex() {
      const position = Math.min(reads++, indexes.length - 1)

      return { index: indexes[position], version: String(position) }
    },
    async putList(key, list) {
      lists.set(key, JSON.parse(JSON.stringify(list)))
    },
    async listParts(prefix) {
      return [...parts].filter(([key]) => key.startsWith(prefix)).map(([key, { modified }]) => ({ key, modified }))
    },
    async putPart(key, text) {
      written.push(key)
      parts.set(key, { text, modified: NOW })
    },
    async deletePart(key) {
      parts.delete(key)
    }
  }
}

describe("buildTeamLists", () => {
  it("writes the full list and the opening list with the newest teams first", async () => {
    const index = Array.from({ length: 130 }, (_, number) => team(number))
    const store = memoryStore(index, index)
    store.readIndex = async () => ({ index, version: "same" })

    const result = await buildTeamLists({ store, gameData, key: KEY })

    const newestFirst = [...index].reverse()
    const opening = unpackOpeningTeams(store.lists.get("api/teams/index/first/m-d.json"))
    assert.deepEqual(result, { regulation: "M-D", teams: 130 })
    assert.deepEqual(unpackTeams(store.lists.get("api/teams/index/all/m-d.json")), newestFirst)
    assert.deepEqual(opening.teams, newestFirst.slice(0, 100))
    assert.equal(opening.total, 130)
  })

  it("offers the Mega Evolution of the Mega Stone a team holds", async () => {
    const index = [team(1, { members: [{ name: "Charizard", item: "Charizardite Y" }] }), team(2, { members: [{ name: "Charizard", item: "Life Orb" }] }), team(3, { members: [{ name: "Clefable" }] })]
    const store = memoryStore(index)
    store.readIndex = async () => ({ index, version: "same" })

    await buildTeamLists({ store, gameData, key: KEY, now: NOW })

    assert.deepEqual(store.lists.get("api/teams/index/first/m-d.json").pokemon, ["Charizard", "Charizard-Mega-Y", "Clefable"])
  })

  it("writes again when the list changes while it is being read", async () => {
    const store = memoryStore([team(1)], [team(1), team(2)])

    await buildTeamLists({ store, gameData, key: KEY })

    assert.deepEqual(unpackTeams(store.lists.get("api/teams/index/all/m-d.json")), [team(2), team(1)])
  })

  it("fails when the list never stops changing", async () => {
    let version = 0
    const store = { ...memoryStore([]), readIndex: async () => ({ index: [], version: String(version++) }) }

    await assert.rejects(buildTeamLists({ store, gameData, key: KEY }), /The M-D list kept changing/)
  })

  it("writes each week once and rewrites only the week that changed", async () => {
    const store = memoryStore([])
    const build = async index => {
      store.readIndex = async () => ({ index, version: "same" })
      store.written.length = 0
      await buildTeamLists({ store, gameData, key: KEY, now: NOW })

      return store.lists.get("api/teams/index/first/m-d.json").parts
    }
    const index = [team(1), team(2), team(10)]

    const first = await build(index)
    const again = await build([...index].reverse())
    const rewritten = [...store.written]
    const changed = await build([...index, team(11)])

    assert.deepEqual([first.length, again, rewritten], [2, first, []])
    assert.deepEqual([changed[1], store.written], [first[1], [`api/teams/index/parts/m-d/${changed[0]}.json`]])
    assert.deepEqual(
      changed.flatMap(part => unpackTeams(JSON.parse(store.parts.get(`api/teams/index/parts/m-d/${part}.json`).text)).map(({ player }) => player)),
      ["Player 10", "Player 11", "Player 1", "Player 2"]
    )
  })

  it("deletes the parts nobody uses after a week", async () => {
    const store = memoryStore([team(1)])
    store.readIndex = async () => ({ index: [team(1)], version: "same" })
    store.parts.set("api/teams/index/parts/m-d/old.json", { modified: NOW - 8 * DAY })
    store.parts.set("api/teams/index/parts/m-d/recent.json", { modified: NOW - 6 * DAY })

    await buildTeamLists({ store, gameData, key: KEY, now: NOW })

    const [part] = store.lists.get("api/teams/index/first/m-d.json").parts
    assert.deepEqual([...store.parts.keys()], ["api/teams/index/parts/m-d/recent.json", `api/teams/index/parts/m-d/${part}.json`])
  })

  it("ignores the lists it writes", async () => {
    const store = memoryStore([])

    assert.equal(await buildTeamLists({ store, gameData, key: "api/teams/index/all/m-d.json" }), null)
    assert.equal(store.lists.size, 0)
  })
})
