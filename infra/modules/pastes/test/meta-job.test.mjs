import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { runMeta } from "../lambda/meta/job.mjs"
import { ownTeams } from "../lambda/meta/own-teams.mjs"
import { memoryStore } from "./fixtures/memory-store.mjs"
import { gameData } from "./fixtures/meta-game-data.mjs"

const now = Date.parse("2026-12-26T09:00:00.000Z")
const showdown = "Charizard @ Life Orb\nAbility: Blaze\nEVs: 2 HP / 32 SpA / 32 Spe\nTimid Nature\n- Heat Wave\n- Solar Beam\n- Protect\n- Tailwind\n"
const pokemon = { id: "charizard", item: "Life Orb", ability: "Blaze", nature: "Timid", attacks: ["Heat Wave", "Solar Beam", "Protect", "Tailwind"] }
const record = overrides => ({ pasteId: "own1", regulation: "M-D", player: "Ana", createdAt: "2026-12-20T10:00:00.000Z", hidden: false, ...overrides })

function setup(teams, files = {}) {
  const standings = Array.from({ length: teams }, (_, index) => ({ player: `player${index}`, placing: index + 1, decklist: [pokemon] }))
  const store = memoryStore({ "teams/entries/own1.json": record(), "api/pastes/own1": { showdown }, ...files })
  const tournament = { id: "t1", name: "Weekly M-D", date: "2026-12-20T00:00:00.000Z", players: teams }
  const options = {
    store,
    regulation: "M-D",
    gameData,
    now,
    getLimitless: async url => (url.includes("standings") ? standings : [tournament, { id: "old", date: "2026-11-01T00:00:00.000Z" }]),
    getJson: async url => (url.includes("rankings") ? { rankings: [] } : assert.fail(url)),
    getText: assert.fail,
    warn: assert.fail
  }

  return { store, options }
}

describe("ownTeams", () => {
  it("should read the listed and the VGCPastes teams of the regulation, but not the ones hidden by moderation", async () => {
    const files = { "api/pastes/own1": { showdown } }
    const records = [
      record({ event: "VR December Challenge", placement: "3rd" }),
      record({ pasteId: "vgc1", hidden: true, source: "vgcpastes" }),
      record({ pasteId: "hidden1", hidden: true }),
      record({ pasteId: "old1", regulation: "M-C" }),
      record({ pasteId: "limit1", source: "limitless" })
    ]

    records.forEach(current => (files[`teams/entries/${current.pasteId}.json`] = current))
    files["api/pastes/vgc1"] = { showdown }

    const result = await ownTeams({ store: memoryStore(files), regulation: "M-D", normalize: member => member.species })

    assert.deepEqual(result, [
      { source: "own", id: "own1", event: "VR December Challenge", players: null, player: "Ana", placement: "3rd", date: "2026-12-20", members: ["Charizard"] },
      { source: "own", id: "vgc1", event: null, players: null, player: "Ana", placement: null, date: "2026-12-20", members: ["Charizard"] }
    ])
  })

  it("should fail when the paste of a team is missing", async () => {
    await assert.rejects(ownTeams({ store: memoryStore({ "teams/entries/own1.json": record() }), regulation: "M-D", normalize: member => member }), { message: "Paste own1 not found" })
  })
})

describe("runMeta", () => {
  it("should publish the meta, its history and the report", async () => {
    const { store, options } = setup(500)

    const result = await runMeta(options)

    assert.deepEqual(result, {
      regulation: "M-D",
      tournaments: 1,
      newTournaments: [{ name: "Weekly M-D", players: 500 }],
      published: null,
      own: 1,
      nextUpdate: "2026-12-29",
      metaPublished: true,
      teams: 501,
      counted: 500,
      showdown: null,
      changes: { top: [{ name: "Charizard", position: 1, before: null, percentage: 100, percentageBefore: null }], first: true },
      warnings: []
    })
    assert.deepEqual(store.files["api/meta/m-d.json"].usage, ["Charizard"])
    assert.deepEqual(store.files["meta/history/m-d/2026-12-26.json"], store.files["api/meta/m-d.json"])
    assert.deepEqual(store.files["meta/status/m-d.json"], { generatedAt: "2026-12-26", counted: 500, usage: ["Charizard"], percentages: { Charizard: 100 } })
    assert.match(store.files["meta/reports/m-d.html"], /501 times lidos, 500 contados/)
  })

  it("should hand the teams to the Teams page and report how many were added", async () => {
    const { options } = setup(500)
    const received = []

    const result = await runMeta({
      ...options,
      publishTeams: async teams => {
        received.push([teams.limitless.length, teams.own.length])

        return { tournaments: 1, teams: 499 }
      }
    })

    assert.deepEqual(received, [[500, 1]])
    assert.deepEqual(result.published, { tournaments: 1, teams: 499 })
  })

  it("should publish the meta even when the teams cannot be added to the Teams page", async () => {
    const { store, options } = setup(500)
    const warnings = []

    const result = await runMeta({ ...options, publishTeams: () => Promise.reject(new Error("offline")), warn: message => warnings.push(message) })

    assert.equal(result.published, null)
    assert.deepEqual(warnings, ["Limitless teams not added to the Teams page: offline"])
    assert.deepEqual(store.files["api/meta/m-d.json"].usage, ["Charizard"])
  })

  it("should let the published file be cached until the next publication", async () => {
    const { store, options } = setup(500)

    await runMeta({ ...options, now: Date.parse("2026-12-26T17:30:00.000Z") })

    assert.deepEqual(store.options["api/meta/m-d.json"], { cacheControl: "public", expires: new Date("2026-12-29T09:10:00.000Z") })
  })

  it("should only add the teams on a day without publication", async () => {
    const good = { usage: ["Clefable"], sets: {} }
    const status = { generatedAt: "2026-12-26", counted: 500, usage: ["Clefable"] }
    const { store, options } = setup(500, { "api/meta/m-d.json": good, "meta/status/m-d.json": status })

    const result = await runMeta({ ...options, now: Date.parse("2026-12-27T09:00:00.000Z"), getJson: assert.fail, publishTeams: async () => ({ tournaments: 1, teams: 499 }) })

    assert.deepEqual(result, {
      regulation: "M-D",
      tournaments: 1,
      newTournaments: [{ name: "Weekly M-D", players: 500 }],
      published: { tournaments: 1, teams: 499 },
      own: 1,
      nextUpdate: "2026-12-29",
      metaPublished: false,
      warnings: []
    })
    assert.deepEqual([store.files["api/meta/m-d.json"], store.files["meta/status/m-d.json"]], [good, status])
  })

  it("should publish on the next day when the last publication failed", async () => {
    const { store, options } = setup(500, { "meta/status/m-d.json": { generatedAt: "2026-12-22", counted: 500, usage: ["Charizard"] } })

    const result = await runMeta({ ...options, now: Date.parse("2026-12-27T09:00:00.000Z") })

    assert.equal(result.metaPublished, true)
    assert.equal(store.files["meta/status/m-d.json"].generatedAt, "2026-12-27")
  })

  it("should publish on any day when forced", async () => {
    const { options } = setup(500, { "meta/status/m-d.json": { generatedAt: "2026-12-26", counted: 500, usage: ["Charizard"] } })

    assert.equal((await runMeta({ ...options, now: Date.parse("2026-12-27T09:00:00.000Z"), force: true })).metaPublished, true)
  })

  it("should keep the last good version when the result is suspicious", async () => {
    const good = { usage: ["Clefable"], sets: {} }
    const { store, options } = setup(500, { "api/meta/m-d.json": good, "meta/status/m-d.json": { counted: 5000, usage: ["Clefable"] } })

    await assert.rejects(runMeta(options), { message: "Meta not published: teams dropped from 5000 to 500" })

    assert.deepEqual(store.files["api/meta/m-d.json"], good)
    assert.deepEqual(store.files["meta/blocked/m-d.json"].usage, ["Charizard"])
    assert.equal(store.files["meta/reports/m-d.html"], undefined)
    assert.match(store.files["meta/reports/m-d-blocked.html"], /500 contados/)
  })

  it("should publish a suspicious result when forced", async () => {
    const { store, options } = setup(20)

    await runMeta({ ...options, force: true })

    assert.equal(store.files["meta/status/m-d.json"].counted, 20)
  })

  it("should refuse a regulation without rules", async () => {
    await assert.rejects(runMeta({ ...setup(1).options, regulation: "M-Z" }), { message: "Regulation M-Z has no meta rules" })
  })
})
