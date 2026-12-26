import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { unpackOpeningTeams, unpackTeams } from "../lambda/team-list.mjs"
import { buildTeamLists } from "../lambda/team-lists-job.mjs"

const KEY = "api/teams/index/m-d.json"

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
  let reads = 0

  return {
    lists,
    async readIndex() {
      const position = Math.min(reads++, indexes.length - 1)

      return { index: indexes[position], version: String(position) }
    },
    async putList(key, list) {
      lists.set(key, JSON.parse(JSON.stringify(list)))
    }
  }
}

describe("buildTeamLists", () => {
  it("writes the full list and the opening list with the newest teams first", async () => {
    const index = Array.from({ length: 130 }, (_, number) => team(number))
    const store = memoryStore(index, index)
    store.readIndex = async () => ({ index, version: "same" })

    const result = await buildTeamLists({ store, key: KEY })

    const newestFirst = [...index].reverse()
    const opening = unpackOpeningTeams(store.lists.get("api/teams/index/first/m-d.json"))
    assert.deepEqual(result, { regulation: "M-D", teams: 130 })
    assert.deepEqual(unpackTeams(store.lists.get("api/teams/index/all/m-d.json")), newestFirst)
    assert.deepEqual(opening.teams, newestFirst.slice(0, 100))
    assert.equal(opening.total, 130)
  })

  it("writes again when the list changes while it is being read", async () => {
    const store = memoryStore([team(1)], [team(1), team(2)])

    await buildTeamLists({ store, key: KEY })

    assert.deepEqual(unpackTeams(store.lists.get("api/teams/index/all/m-d.json")), [team(2), team(1)])
  })

  it("fails when the list never stops changing", async () => {
    let version = 0
    const store = { ...memoryStore([]), readIndex: async () => ({ index: [], version: String(version++) }) }

    await assert.rejects(buildTeamLists({ store, key: KEY }), /The M-D list kept changing/)
  })

  it("ignores the lists it writes", async () => {
    const store = memoryStore([])

    assert.equal(await buildTeamLists({ store, key: "api/teams/index/all/m-d.json" }), null)
    assert.equal(store.lists.size, 0)
  })
})
