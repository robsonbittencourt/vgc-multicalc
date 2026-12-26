import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { limitlessClient, limitlessTeams, updateLimitless } from "../lambda/meta/limitless.mjs"

const now = Date.parse("2026-12-26T12:00:00.000Z")
const tournament = (id, date, name = "Weekly M-D") => ({ id, name, date, players: 40 })

function memoryStore(files = {}) {
  return { files, getJson: async key => (files[key] ? structuredClone(files[key]) : null), putJson: async (key, value) => (files[key] = structuredClone(value)) }
}

function response(status, body, ratelimit) {
  return { status, ok: status === 200, headers: new Headers(ratelimit ? { ratelimit } : {}), json: async () => body }
}

describe("limitlessClient", () => {
  it("should wait for the reset and retry when the limit is reached", async () => {
    const answers = [response(429, null, '"50-in-5min"; r=0; t=7'), response(200, ["ok"], '"50-in-5min"; r=12; t=7')]
    const pauses = []
    const get = limitlessClient({ fetchPage: async () => answers.shift(), pause: async seconds => pauses.push(seconds) })

    const result = await get("url")

    assert.deepEqual(result, ["ok"])
    assert.deepEqual(pauses, [8])
  })

  it("should fail on any other error", async () => {
    const get = limitlessClient({ fetchPage: async () => response(500, null) })

    await assert.rejects(get("url"), { message: "500 url" })
  })
})

describe("updateLimitless", () => {
  it("should download only the finished tournaments it does not have", async () => {
    const known = { ...tournament("known", "2026-12-10T00:00:00.000Z"), downloaded: true }
    const store = memoryStore({ "meta/limitless/tournaments.json": { known } })
    const requested = []
    const list = [tournament("running", "2026-12-26T00:00:00.000Z"), tournament("finished", "2026-12-20T00:00:00.000Z"), known, tournament("old", "2026-11-20T00:00:00.000Z")]
    const get = async url => {
      requested.push(url.split("/tournaments")[1])
      return url.includes("standings") ? [{ player: "ana" }] : list
    }

    const result = await updateLimitless({ store, get, since: "2026-12-02", now })

    assert.deepEqual(result, { total: 3, downloaded: [{ name: "Weekly M-D", players: 40 }], failures: [] })
    assert.deepEqual(requested, ["?game=VGC&limit=100&page=1", "/finished/standings"])
    assert.equal(store.files["meta/limitless/tournaments.json"].finished.downloaded, true)
    assert.equal(store.files["meta/limitless/tournaments.json"].running.downloaded, undefined)
  })

  it("should keep a failed tournament for the next run", async () => {
    const store = memoryStore()
    const get = async url => {
      if (url.includes("standings")) throw new Error("503")
      return [tournament("a", "2026-12-20T00:00:00.000Z"), tournament("old", "2026-11-20T00:00:00.000Z")]
    }

    const result = await updateLimitless({ store, get, since: "2026-12-02", now })

    assert.deepEqual(result, { total: 1, downloaded: [], failures: ["Weekly M-D: 503"] })
    assert.equal(store.files["meta/limitless/tournaments.json"].a.downloaded, undefined)
  })
})

describe("limitlessTeams", () => {
  it("should read the teams of the regulation and record the regulation of each tournament", async () => {
    const player = { player: "ana", name: "Ana", placing: 3, decklist: [{ id: "heatran", item: "Life Orb", ability: "Flash Fire", nature: "Modest", attacks: ["Protect"] }] }
    const store = memoryStore({
      "meta/limitless/tournaments.json": {
        a: { ...tournament("a", "2026-12-20T00:00:00.000Z"), downloaded: true },
        b: { ...tournament("b", "2026-12-20T00:00:00.000Z", "Reg M-C Cup"), downloaded: true },
        c: { ...tournament("c", "2026-12-20T00:00:00.000Z"), downloaded: true },
        d: tournament("d", "2026-12-26T00:00:00.000Z")
      },
      "meta/limitless/standings/a.json": [player, { player: "bia" }],
      "meta/limitless/standings/b.json": [player],
      "meta/limitless/standings/c.json": [{ player: "bia" }]
    })

    const result = await limitlessTeams({ store, regulation: "M-D", normalize: pokemon => pokemon })

    assert.equal(result.tournaments, 1)
    assert.deepEqual(result.skipped, { notDownloaded: 1, withoutLists: 1, otherRegulation: [{ name: "Reg M-C Cup", regulation: "M-C", teams: 1 }] })
    assert.deepEqual(result.teams, [
      {
        source: "limitless",
        id: "a/ana",
        event: "Weekly M-D",
        players: 40,
        player: "ana",
        playerName: "Ana",
        placement: 3,
        date: "2026-12-20",
        members: [{ species: "heatran", item: "Life Orb", ability: "Flash Fire", nature: "Modest", moves: ["Protect"] }]
      }
    ])
    assert.equal(store.files["meta/limitless/tournaments.json"].b.regulation, "M-C")
  })
})
