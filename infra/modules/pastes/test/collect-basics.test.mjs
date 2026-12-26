import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { createCanonicalizer, UnknownNameError } from "../lambda/collect/canonical.mjs"
import { createDownloads, PostponedError } from "../lambda/collect/downloads.mjs"
import { divisionOf, eventKey, eventName } from "../lambda/collect/event-names.mjs"
import { activeRegulations } from "../lambda/collect/regulations.mjs"
import { createReport, readReport, saveReport } from "../lambda/collect/report.mjs"
import { compareDetail, lineup, parseTeam, showdownText, statPoints, vrPasteSets } from "../lambda/collect/sets.mjs"
import { decodeEntities, isoDate, parseCsv, plainText } from "../lambda/collect/text.mjs"
import { memoryStore } from "./fixtures/memory-store.mjs"
import { gameData } from "./fixtures/meta-game-data.mjs"

describe("text", () => {
  it("should read quoted fields, line breaks and doubled quotes", () => {
    assert.deepEqual(parseCsv('a,"b, ""c""\nd"\r\n1,2'), [
      ["a", 'b, "c"\nd'],
      ["1", "2"]
    ])
    assert.deepEqual(parseCsv("a,b\n"), [["a", "b"]])
  })

  it("should turn html into plain text", () => {
    assert.equal(plainText("<b>Ana&#39;s</b>&nbsp; team &amp; co"), "Ana's team & co")
    assert.equal(decodeEntities("&#x41;&lt;&gt;&quot;&apos;"), "A<>\"'")
  })

  it("should build an ISO date only from a known month", () => {
    assert.deepEqual([isoDate("5", "January", "2027"), isoDate("5", "Foo", "2027")], ["2027-01-05", null])
  })
})

describe("sets", () => {
  const text = "Sparky (Charizard) (M) @ Life Orb\r\nAbility: Blaze\r\nEVs: 4 HP / 252 SpA / 252 Spe\r\nTimid Nature\r\nTera Type: Fire\r\n- Heat Wave\r\n- Protect\r\n\r\nClefable\r\n"

  it("should read a team, turning EVs into SPs", () => {
    assert.deepEqual(parseTeam(text), [
      { species: "Charizard", item: "Life Orb", ability: "Blaze", nature: "Timid", sps: { hp: 1, spa: 32, spe: 32 }, moves: ["Heat Wave", "Protect"] },
      { species: "Clefable", item: undefined, moves: [] }
    ])
  })

  it("should write the team back with SPs", () => {
    assert.equal(showdownText(parseTeam(text)), "Charizard @ Life Orb\nAbility: Blaze\nLevel: 50\nEVs: 1 HP / 32 SpA / 32 Spe\nTimid Nature\n- Heat Wave\n- Protect\n\nClefable\nLevel: 50\n")
    assert.equal(showdownText([{ species: "Aegislash-Shield", moves: [] }]), "Aegislash\nLevel: 50\n")
  })

  for (const [description, stats, expected] of [
    ["keep SPs", { hp: 32, atk: 32, def: 2 }, { hp: 32, atk: 32, def: 2 }],
    ["ignore EVs below 4", { hp: 2, atk: 252 }, { hp: 0, atk: 32 }],
    ["refuse impossible totals", { hp: 252, atk: 252, def: 252 }, undefined],
    ["refuse unknown stats", { foo: 4 }, undefined],
    ["refuse empty spreads", { hp: 0 }, undefined],
    ["accept a team without spreads", undefined, undefined]
  ]) {
    it(`should ${description}`, () => assert.deepEqual(statPoints(stats), expected))
  }

  it("should prefer the team with more SPs, then natures, then moves", () => {
    const set = overrides => [{ moves: ["A"], ...overrides }]

    assert.ok(compareDetail(set({ sps: { hp: 1 } }), set({ nature: "Timid", moves: ["A", "B"] })) > 0)
    assert.ok(compareDetail(set({}), set({ nature: "Timid" })) < 0)
    assert.equal(compareDetail(set({}), set({})), 0)
  })

  it("should compare lineups by the base name of the Pokémon", () => {
    assert.equal(lineup(["Charizard-Mega-Y", "Flabébé"]), lineup(["Flabébé", "Charizard Mega Y"]))
  })

  it("should read the sets of a VR paste", () => {
    assert.deepEqual(vrPasteSets({ teams: [{ species: "Clefable", evs: { hp: 32 } }] })[0], { species: "Clefable", item: undefined, ability: undefined, nature: undefined, moves: [], sps: { hp: 32 } })
    assert.equal(vrPasteSets(null), undefined)
  })
})

describe("createCanonicalizer", () => {
  function setup() {
    const notes = []

    return { notes, names: createCanonicalizer(gameData, message => notes.push(message)) }
  }

  it("should use the names of the site", () => {
    const { names, notes } = setup()
    const raw = { species: "aegislash", item: "life orb", ability: "BLAZE", nature: "timid", moves: ["heat-wave", ""], sps: { hp: 1 } }

    assert.deepEqual(names.set(raw, "MD1"), { species: "Aegislash-Shield", item: "Life Orb", ability: "Blaze", nature: "Timid", moves: ["Heat Wave"], sps: { hp: 1 } })
    assert.deepEqual(notes, [])
  })

  it("should fix a misspelled name and tell it", () => {
    const { names, notes } = setup()

    assert.equal(names.set({ species: "Clefable", ability: "Magic Gaurd", moves: [] }, "MD1").ability, "Magic Guard")
    assert.deepEqual(notes, ['MD1: "Magic Gaurd" corrigido para "Magic Guard"'])
  })

  it("should correct a misspelled Pokémon", () => {
    const { names } = setup()

    assert.equal(names.pokemon("Charizrd", "MD1"), "Charizard")
  })

  it("should refuse a name without a single close match", () => {
    const { names } = setup()

    assert.throws(() => names.pokemon("Missingno", "MD1"), new UnknownNameError('Pokémon desconhecido "Missingno"'))
  })

  it("should keep an unknown item and tell it", () => {
    const { names, notes } = setup()

    assert.deepEqual([names.item("Mystery Stone", "MD1"), names.item("No Item", "MD1"), names.item(undefined, "MD1")], ["Mystery Stone", undefined, undefined])
    assert.deepEqual(notes, ['MD1: item desconhecido "Mystery Stone", mantido como está'])
  })
})

describe("event names", () => {
  for (const [title, expected] of [
    ["2027 Taiwan Premier Ball League", "Taiwan PBL 2027"],
    ["2027 Buenos Aires Special Championships", "Buenos Aires SPE 2027"],
    ["2027 Stuttgart Regional Championships", "Stuttgart Regional 2027"],
    ["2027 Latin America International Championships", "LAIC 2027"],
    ["2027 Europe International Championships", "EUIC 2027"],
    ["VR October Challenge #1", "VR October Challenge"],
    ["VR October Challenge #2", "VR October Challenge #2"]
  ]) {
    it(`should call "${title}" ${expected}`, () => assert.equal(eventName(title), expected))
  }

  it("should let a correction win", () => assert.equal(eventName("Cup", { Cup: "Big Cup" }), "Big Cup"))

  it("should match the same event written in another way", () => {
    assert.equal(eventKey("2027 Global Challenge II (Seniors)"), eventKey("Global Challenge II 2027"))
    assert.notEqual(eventKey("VR October Challenge #2"), eventKey("VR October Challenge"))
    assert.equal(eventKey(undefined), "")
  })

  it("should find the division", () => assert.deepEqual([divisionOf("Nice (Seniors)"), divisionOf("Nice", "3rd (Junior)"), divisionOf("Nice", undefined)], ["senior", "junior", "masters"]))
})

describe("activeRegulations", () => {
  const regulations = [
    { id: "A", start: "2026-09-02" },
    { id: "B", start: "2026-12-02" },
    { id: "C", start: "2027-03-01" }
  ]

  for (const [day, expected] of [
    ["2026-10-01", ["A"]],
    ["2027-01-01", ["A", "B"]],
    ["2027-01-02", ["B"]]
  ]) {
    it(`should read ${expected.join(" and ")} on ${day}`, () => {
      assert.deepEqual(
        activeRegulations(day, regulations).map(({ id }) => id),
        expected
      )
    })
  }

  it("should know the current regulation", () => assert.equal(activeRegulations("2027-01-10")[0].id, "M-D"))
})

describe("createDownloads", () => {
  function setup(responses, options = {}) {
    const store = memoryStore()
    const calls = []
    const pauses = []
    const request = async (url, init) => {
      calls.push({ url, ...init })

      const response = responses.shift()

      if (response instanceof Error) throw response

      return response
    }

    return { store, calls, pauses, downloads: createDownloads({ store, limit: 5, hasTime: () => true, request, pause: async time => pauses.push(time), ...options }) }
  }

  const ok = body => ({ ok: true, status: 200, json: async () => body, text: async () => body })

  it("should download each paste only once", async () => {
    const { store, calls, downloads, pauses } = setup([ok({ teams: [] })])

    assert.deepEqual([await downloads.vrpaste("abc"), await downloads.vrpaste("abc")], [{ teams: [] }, { teams: [] }])
    assert.deepEqual([calls.length, pauses, downloads.downloaded()], [1, [1000], 1])
    assert.deepEqual(store.files["collect/pastes/vrpastes/abc.json"], { teams: [] })
  })

  it("should leave the paste for the next day when the limit or the time is over", async () => {
    await assert.rejects(setup([], { limit: 0 }).downloads.pokepaste("a1"), PostponedError)
    await assert.rejects(setup([], { hasTime: () => false }).downloads.pokepaste("a1"), PostponedError)
  })

  it("should try again after a failure", async () => {
    const { downloads, pauses } = setup([new Error("reset"), { ok: false, status: 500 }, ok("page")])

    assert.equal(await downloads.text("https://x"), "page")
    assert.deepEqual(pauses, [1000, 2000])
  })

  it("should give up after three failures", async () => {
    await assert.rejects(setup(Array(3).fill({ ok: false, status: 503 })).downloads.text("https://x"), { message: "503 https://x" })
  })

  it("should accept a page or paste that does not exist", async () => {
    const missing = { ok: false, status: 404 }
    const { downloads, store } = setup([missing, missing, missing])

    assert.deepEqual([await downloads.text("https://x"), await downloads.pokepaste("a1"), await downloads.postJson("https://x", {})], [null, null, null])
    assert.deepEqual(store.files, {})
  })

  it("should post json", async () => {
    const { downloads, calls } = setup([ok({ total: 1 })])

    assert.deepEqual(await downloads.postJson("https://x", { a: 1 }), { total: 1 })
    assert.deepEqual([calls[0].method, calls[0].body], ["POST", '{"a":1}'])
  })
})

describe("createReport", () => {
  function problemsOn(day, known, ...problems) {
    const report = createReport(day)

    problems.forEach(problem => report.source("a", "Sheet").problem(problem))
    report.source("a", "Sheet").note("noted")

    return report.summary(known).sources[0]?.problems
  }

  it("should tell a problem when it starts, on its third day and on Tuesdays", () => {
    const known = {}

    assert.deepEqual(
      ["2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30"].map(day => problemsOn(day, known, "broken").length),
      [1, 0, 1, 1, 0]
    )
  })

  it("should tell again a problem that came back", () => {
    const known = {}

    problemsOn("2026-12-23", known, "broken")
    problemsOn("2026-12-24", known)

    assert.deepEqual(problemsOn("2026-12-25", known, "broken"), ["broken"])
  })

  it("should only read the report of the day", async () => {
    const store = memoryStore()

    await saveReport(store, createReport("2026-12-26").summary({}))

    assert.deepEqual([await readReport(store, "2026-12-26"), await readReport(store, "2026-12-27")], [{ day: "2026-12-26", sources: [] }, null])
  })
})
