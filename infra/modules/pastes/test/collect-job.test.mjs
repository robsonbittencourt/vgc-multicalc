import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { collectTeams } from "../lambda/collect/job.mjs"
import { refreshedPaths } from "../lambda/collect/refreshed-paths.mjs"
import { CALENDAR, calendar, CIRCUIT, circuitHome, circuitPage, emptyFiles, eventPage, fakeWeb, LINEUP, memoryPastes, REPLICA, replicaPage, sheet, SHEET_MC, SHEET_MD, showdown, SPECIES, storeOf } from "./fixtures/collect-web.mjs"
import { gameData } from "./fixtures/meta-game-data.mjs"

const VR_PASTE = id => `https://vrpaste-backend.vercel.app/api/paste/${id}?lang=english`
const POKEPASTE = id => `https://pokepast.es/${id}/json`
const META_VGC = "https://metavgc.com/api/vgc/teams"
const withSps = LINEUP.map(set => ({ ...set, nature: "Timid", evs: "32 HP / 32 Spe" }))
const vrPaste = (overrides = {}) => ({ teams: LINEUP.map(set => ({ ...set, ...overrides })) })

function setup(pages = {}, { files = emptyFiles(), conflicts } = {}) {
  const web = {
    [SHEET_MC]: sheet("M-C"),
    [SHEET_MD]: sheet("M-D"),
    [CALENDAR]: calendar({ slug: "2027-atlanta", name: "Atlanta Regional", date: "17 Jan 2027" }),
    [CIRCUIT]: circuitHome({ slug: "vr-nov26", name: "Old", date: "7 Nov", regulation: "M-C" }),
    ...pages
  }
  web[REPLICA] ??= replicaPage({ slug: "2027-none", event: "None Regional", player: "Nobody", code: "NNNNNNNNNN" })
  const store = storeOf(files)
  const refreshed = []
  const run = async (day, options = {}) => {
    const { request, requests } = fakeWeb(web)
    const result = await collectTeams({
      store,
      pastes: memoryPastes(files, { conflicts }),
      gameData,
      regulation: "M-D",
      now: Date.parse(`${day}T08:30:00.000Z`),
      hasTime: () => true,
      request,
      pause: async () => {},
      getLimitless: async () => [{ id: "old", date: "2026-11-01T00:00:00.000Z" }],
      refresh: async ids => refreshed.push(...ids),
      ...options
    })

    return { requests, sources: Object.fromEntries(result.sources.map(source => [source.label, source])) }
  }
  const records = () => Object.entries(files).flatMap(([key, value]) => (key.startsWith("teams/entries/") ? [value] : []))
  const listed = (regulation = "m-d") => files[`api/teams/index/${regulation}.json`] ?? []

  return { web, files, refreshed, run, records, listed }
}

function counts({ added, updated, hidden, postponed, problems }) {
  return { added, updated, hidden, postponed, problems }
}

const nothing = { added: 0, updated: 0, hidden: 0, postponed: 0, problems: [] }

describe("collectTeams", () => {
  it("should need the initial state", async () => {
    await assert.rejects(setup({}, { files: {} }).run("2026-12-26"), { message: "The collection has no initial state" })
  })

  it("should keep going when a source fails", async () => {
    const { run, listed } = setup({ [SHEET_MC]: "<html>", [SHEET_MD]: sheet("M-D", { id: "MD1" }), [REPLICA]: undefined, [CALENDAR]: "", [CIRCUIT]: "" })

    const { sources } = await run("2026-12-26", { getLimitless: async () => Promise.reject(new Error("503")) })

    assert.deepEqual(sources.VGCPastes.problems, ["a planilha da M-C tem o título desconhecido"])
    assert.deepEqual(sources.Eventos.problems, ["o calendário da Victory Road veio vazio ou mudou de formato", "a lista de torneios do Circuit veio vazia ou mudou de formato"])
    assert.deepEqual(sources.Limitless.problems, ["503"])
    assert.equal(listed().length, 1)
  })

  it("should publish the list the next day when it kept changing", async () => {
    const { run, listed } = setup({ [SHEET_MD]: sheet("M-D", { id: "MD1" }) }, { conflicts: 1000 })
    const { sources } = await run("2026-12-26")

    assert.deepEqual([...new Set(Object.values(sources).flatMap(({ problems }) => problems))], ["The M-D list kept changing"])
    assert.equal(listed().length, 0)
  })

  it("should put back in the list a team whose record is not there", async () => {
    const { run, files, listed } = setup({ [SHEET_MD]: sheet("M-D", { id: "MD1" }) })

    await run("2026-12-26")
    files["api/teams/index/m-d.json"] = []
    await run("2026-12-27")

    assert.equal(listed().length, 1)
  })

  it("should tell when the cache of the updated teams was not cleared", async () => {
    const { web, run } = setup({ [SHEET_MD]: sheet("M-D", { id: "MD1" }) })

    await run("2026-12-26")
    web[SHEET_MD] = sheet("M-D", { id: "MD1", replicaCode: "ABCDEFGHJK" })

    const { sources } = await run("2026-12-27", { refresh: async () => Promise.reject(new Error("denied")) })

    assert.deepEqual(sources.Eventos.problems, ["cache não limpo: denied"])
  })

  it("should add the Limitless teams and tell the new tournaments", async () => {
    const { run, records } = setup()
    const decklist = SPECIES.map(id => ({ id, item: "Life Orb", ability: "Blaze", nature: "Timid", attacks: ["Protect"] }))
    const tournament = { id: "t1", name: "Weekly M-D", date: "2026-12-20T00:00:00.000Z", players: 64 }
    const broken = { id: "t2", name: "Broken", date: "2026-12-20T00:00:00.000Z", players: 64 }

    const { sources } = await run("2026-12-26", {
      getLimitless: async url => {
        if (url.includes("t2/standings")) throw new Error("500")
        if (url.includes("standings")) return [{ player: "bia", placing: 1, decklist }]

        return [tournament, broken, { id: "old", date: "2026-11-01T00:00:00.000Z" }]
      }
    })

    assert.deepEqual([sources.Limitless.added, sources.Limitless.tournaments, sources.Limitless.problems], [1, [{ name: "Weekly M-D", players: 64 }], ["torneio não baixado: Broken: 500"]])
    assert.equal(records()[0].source, "limitless")
  })
})

describe("VGCPastes", () => {
  const row = overrides => ({ id: "MD1", pokepaste: "https://pokepast.es/abc123", ...overrides })
  const paste = sets => ({ [POKEPASTE("abc123")]: { paste: showdown(sets) } })

  it("should publish a new row with the sets of its paste", async () => {
    const { run, records, files, listed } = setup({ [SHEET_MD]: sheet("M-D", row({ event: "Local Cup", placement: "Runner Up", replicaCode: "ABCDEFGHJK", items: ["Life Orb"], description: `${"Long ".repeat(14)}name` })), ...paste(withSps) })

    const { sources } = await run("2026-12-26")
    const [record] = records()

    assert.deepEqual(counts(sources.VGCPastes), { ...nothing, added: 1 })
    assert.deepEqual(
      { ...record, pasteId: null, tokenHash: null },
      {
        name: `${"Long ".repeat(14)}name`,
        player: "Ana",
        pasteId: null,
        regulation: "M-D",
        members: [{ name: "Charizard", item: "Life Orb" }, { name: "Clefable" }, { name: "Floette-Eternal" }, { name: "Tatsugiri" }, { name: "Tatsugiri-Droopy" }, { name: "Aegislash-Shield" }],
        hasSps: true,
        createdAt: "2026-12-19T00:00:00.000Z",
        tokenHash: null,
        hidden: false,
        handle: "ana_vgc",
        event: "Local Cup",
        placement: "2nd",
        replicaCode: "ABCDEFGHJK",
        source: "vgcpastes"
      }
    )
    assert.equal(files[`api/pastes/${record.pasteId}`].name, "Long ".repeat(12).trim())
    assert.match(files[`api/pastes/${record.pasteId}`].showdown, /^Charizard @ Life Orb\nLevel: 50\nEVs: 32 HP \/ 32 Spe\nTimid Nature\n- Protect\n/)
    assert.equal(listed()[0].pasteId, record.pasteId)
  })

  it("should not read or write anything again when the sheet did not change", async () => {
    const { run, files } = setup({ [SHEET_MD]: sheet("M-D", row()), ...paste() })

    await run("2026-12-26")
    const before = structuredClone(files)
    const { sources, requests } = await run("2026-12-27")

    assert.deepEqual(counts(sources.VGCPastes), nothing)
    assert.ok(!requests.includes(POKEPASTE("abc123")))
    assert.deepEqual({ ...files, "collect/report.json": null }, { ...before, "collect/report.json": null })
  })

  it("should update an edited row in the same link", async () => {
    const { web, run, records, files, refreshed } = setup({ [SHEET_MD]: sheet("M-D", row()), ...paste() })

    await run("2026-12-26")
    const [{ pasteId }] = records()
    web[SHEET_MD] = sheet("M-D", row({ replicaCode: "ABCDEFGHJK", pokepaste: "https://pokepast.es/def456" }))
    web[POKEPASTE("def456")] = { paste: showdown(withSps) }
    const { sources } = await run("2026-12-27")

    assert.equal(sources.VGCPastes.updated, 1)
    assert.deepEqual(
      records().map(record => [record.pasteId, record.replicaCode, record.hasSps]),
      [[pasteId, "ABCDEFGHJK", true]]
    )
    assert.deepEqual([files[`api/pastes/${pasteId}`].replicaCode, refreshed], ["ABCDEFGHJK", [pasteId]])
  })

  it("should publish another team when the id was given to someone else", async () => {
    const { web, run, records } = setup({ [SHEET_MD]: sheet("M-D", row({ pokepaste: "" })) })

    await run("2026-12-26")
    web[SHEET_MD] = sheet("M-D", row({ pokepaste: "", player: "Bia", description: "Bia's Team", date: "20 Dec 2026" }))
    await run("2026-12-27")

    assert.deepEqual(
      records().map(({ player }) => player),
      ["Ana", "Bia"]
    )
  })

  it("should make only the team with an unknown name or date wait", async () => {
    const species = ["Missingno", ...SPECIES.slice(1)]
    const { run, records } = setup({ [SHEET_MD]: sheet("M-D", row({ pokepaste: "", species }), row({ id: "MD2", pokepaste: "", date: "soon" }), row({ id: "MD3", pokepaste: "", event: "Video" })) })

    const { sources } = await run("2026-12-26")

    assert.deepEqual(sources.VGCPastes.problems, ['MD1: Pokémon desconhecido "Missingno"', 'MD2: data desconhecida "soon"'])
    assert.deepEqual(
      records().map(({ event }) => event),
      [undefined]
    )
  })

  it("should leave for tomorrow what does not fit in the run", async () => {
    const { run, records } = setup({ [SHEET_MD]: sheet("M-D", row()), ...paste() })

    const { sources } = await run("2026-12-26", { hasTime: () => false })
    await run("2026-12-27")

    assert.equal(sources.VGCPastes.postponed, 1)
    assert.equal(records().length, 1)
  })

  it("should trust the paste when one Pokémon differs and the sheet when they do not match", async () => {
    const other = LINEUP.map(set => (set.species === "Clefable" ? { ...set, species: "Charizard-Mega-Y" } : set))
    const { run, records } = setup({
      [SHEET_MD]: sheet("M-D", row(), row({ id: "MD2", player: "Bia", pokepaste: "https://pokepast.es/def456" })),
      ...paste(other),
      [POKEPASTE("def456")]: { paste: showdown(LINEUP.slice(0, 2)) }
    })

    const { sources } = await run("2026-12-26")

    assert.deepEqual(sources.VGCPastes.notes, ["MD1: a planilha tem Clefable e o paste tem Charizard-Mega-Y; usado o paste", "MD2: o paste não corresponde à planilha; usados só os Pokémon e itens da planilha"])
    assert.deepEqual(
      records().map(({ members }) => members[1].name),
      ["Charizard-Mega-Y", "Clefable"]
    )
  })

  it("should hide a team that left the sheet for 14 days and show it when it comes back", async () => {
    const others = Array.from({ length: 3 }, (_, index) => row({ id: `MD${index + 2}`, pokepaste: "" }))
    const full = sheet("M-D", row({ pokepaste: "" }), ...others)
    const { web, run, listed, records } = setup({ [SHEET_MD]: full })

    await run("2026-12-20")
    web[SHEET_MD] = sheet("M-D", ...others)
    await run("2026-12-21")
    await run("2027-01-03")
    assert.equal(listed().length, 4)

    const { sources } = await run("2027-01-04")

    assert.deepEqual([sources.VGCPastes.hidden, listed().length, records().length], [1, 3, 4])
    assert.equal((await run("2027-01-05")).sources.VGCPastes.hidden, 0)

    web[SHEET_MD] = full
    await run("2027-01-06")

    assert.equal(listed().length, 4)
  })

  it("should hide nothing when many teams leave at once or a column moves", async () => {
    const rows = Array.from({ length: 8 }, (_, index) => row({ id: `MD${index + 1}`, player: `P${index}`, pokepaste: "" }))
    const { web, run, listed } = setup({ [SHEET_MD]: sheet("M-D", ...rows) })

    await run("2026-12-20")
    web[SHEET_MD] = sheet("M-D")
    assert.deepEqual((await run("2026-12-21")).sources.VGCPastes.problems, ["8 times da M-D sumiram da planilha de uma vez; nenhum foi escondido"])

    web[SHEET_MD] = sheet("M-D", ...rows).replace("Date Shared", "Shared")
    assert.deepEqual((await run("2026-12-22")).sources.VGCPastes.problems, ['a coluna "Date Shared" da planilha da M-D mudou de lugar'])
    assert.equal(listed().length, 8)
  })

  it("should not use a replica code that belongs to another team", async () => {
    const { run, records } = setup({ [SHEET_MD]: sheet("M-D", row({ pokepaste: "", replicaCode: "ABCDEFGHJK" }), row({ id: "MD2", player: "Bia", pokepaste: "", replicaCode: "ABCDEFGHJK" })) })

    await run("2026-12-26")

    assert.deepEqual(
      records().map(({ replicaCode }) => replicaCode),
      ["ABCDEFGHJK", undefined]
    )
  })
})

describe("events", () => {
  const singapore = { slug: "2027-singapore-pbl", name: "Singapore Premier Ball League", date: "20 Dec 2026" }
  const SINGAPORE = "https://victoryroad.pro/2027-singapore-pbl/"
  const page = (...players) => eventPage("2027 Singapore Premier Ball League", { "Teams and results": players })
  const bia = { rank: 1, player: "Bia Lee", handle: "biavgc", paste: "aaa" }

  it("should publish the teams of an event that ended", async () => {
    const seniors = [{ rank: 3, player: "Leo S.", paste: "bbb" }]
    const { run, records } = setup({
      [CALENDAR]: calendar(singapore),
      [SINGAPORE]: eventPage("2027 Singapore Premier Ball League", { "Teams and results": [bia, { rank: 65, player: "Late", paste: "ccc" }, { rank: 4, player: "No Paste" }], "Senior Top 4": seniors }),
      [VR_PASTE("aaa")]: vrPaste({ evs: { hp: 252, spe: 252 } }),
      [VR_PASTE("bbb")]: vrPaste()
    })

    const { sources } = await run("2026-12-26")

    assert.deepEqual(sources.Eventos.notes, ["evento aberto: Singapore Premier Ball League"])
    assert.deepEqual(counts(sources["Victory Road"]), { ...nothing, added: 2 })
    assert.deepEqual(
      records().map(({ name, player, handle, event, placement, hasSps, createdAt, source }) => ({ name, player, handle, event, placement, hasSps, createdAt, source })),
      [
        { name: "biavgc's Singapore PBL 2027 Champion Team", player: "Bia Lee", handle: "biavgc", event: "Singapore PBL 2027", placement: "Champion", hasSps: true, createdAt: "2026-12-20T12:00:00.000Z", source: undefined },
        { name: "Leo S.'s Singapore PBL 2027 (Seniors) Top 4 Team", player: "Leo S.", handle: undefined, event: "Singapore PBL 2027 (Seniors)", placement: "3rd", hasSps: false, createdAt: "2026-12-20T12:00:00.000Z", source: undefined }
      ]
    )
  })

  it("should wait for the end of the event and ignore other regulations and events without lists", async () => {
    const { run, requests } = await setup({
      [CALENDAR]: calendar(
        { ...singapore, date: "26 Dec 2026" },
        { slug: "2027-old", name: "Old Regional", date: "1 Nov 2026" },
        { slug: "2027-b", name: "B Regional", regulation: "M-B", date: "20 Dec 2026" },
        { slug: "2027-gc", name: "Global Challenge III", date: "20 Dec 2026" }
      )
    })
      .run("2026-12-26")
      .then(({ requests, sources }) => ({ requests, run: sources }))

    assert.deepEqual(run.Eventos.notes, [])
    assert.ok(!requests.includes(SINGAPORE))
  })

  it("should warn about a regulation that is not configured", async () => {
    const { sources } = await setup({ [CALENDAR]: calendar({ ...singapore, regulation: "M-E", date: "20 Jan 2027" }) }).run("2026-12-26")

    assert.deepEqual(sources.Eventos.problems, ["o calendário já tem eventos da M-E, que ainda não está configurada"])
  })

  it("should publish the circuit first and complete the same teams from the Victory Road page", async () => {
    const event = { slug: "vr-dec26-2", name: "VR December Challenge #2", date: "19 Dec" }
    const { web, run, records } = setup({
      [CIRCUIT]: circuitHome(event),
      "https://circuit.victoryroad.pro/tournament/vr-dec26-2": circuitPage(event.name, { rank: 1, player: "Bia Lee", paste: "aaa" }, { rank: 33, player: "Late", paste: "ccc" }),
      [VR_PASTE("aaa")]: vrPaste()
    })

    const first = await run("2026-12-26")

    assert.deepEqual(counts(first.sources.Circuit), { ...nothing, added: 1 })
    assert.ok(!first.requests.includes("https://victoryroad.pro/vr-dec26-2/"))
    const [{ pasteId }] = records()

    web[CALENDAR] = calendar({ ...event, date: "19 Dec 2026" })
    web["https://victoryroad.pro/vr-dec26-2/"] = eventPage(event.name, { "Top cut": [{ ...bia, player: "Beatriz Lee", code: "ABCDEFGHJK" }] })
    const { sources, requests } = await run("2026-12-27")

    assert.deepEqual(counts(sources["Victory Road"]), { ...nothing, updated: 1 })
    assert.deepEqual(
      records().map(record => [record.pasteId, record.player, record.handle, record.replicaCode]),
      [[pasteId, "Bia Lee", "biavgc", "ABCDEFGHJK"]]
    )
    assert.ok(!requests.includes(VR_PASTE("aaa")))
  })

  it("should keep the link of a VGCPastes team and take the sets with more detail", async () => {
    const sheetTeam = { id: "MD1", player: "Bia", handle: "biavgc", event: "Singapore PBL 2027", placement: "Champion", pokepaste: "" }
    const { web, run, records, files } = setup({ [SHEET_MD]: sheet("M-D", sheetTeam) })

    await run("2026-12-21")
    const [{ pasteId }] = records()
    web[CALENDAR] = calendar(singapore)
    web[SINGAPORE] = page(bia)
    web[VR_PASTE("aaa")] = vrPaste({ evs: { hp: 32 } })
    await run("2026-12-22")

    assert.deepEqual(
      records().map(record => [record.pasteId, record.player, record.hasSps, record.source]),
      [[pasteId, "Bia", true, "vgcpastes"]]
    )
    assert.match(files[`api/pastes/${pasteId}`].showdown, /EVs: 32 HP/)
  })

  it("should link a sheet row to the team already published from the event", async () => {
    const { web, run, records } = setup({ [CALENDAR]: calendar(singapore), [SINGAPORE]: page(bia, { rank: 2, player: "Caio", paste: "bbb" }), [VR_PASTE("aaa")]: vrPaste(), [VR_PASTE("bbb")]: vrPaste() })

    await run("2026-12-21")
    const links = records().map(({ pasteId }) => pasteId)
    web[SHEET_MD] = sheet(
      "M-D",
      { id: "MD1", player: "B. Lee", handle: "x_bia", event: "Singapore PBL 2027", placement: "Champion", pokepaste: "", replicaCode: "ABCDEFGHJK" },
      { id: "MD2", player: "Caio", handle: "Caio", event: "Singapore PBL 2027", placement: "Top 8", pokepaste: "" }
    )
    await run("2026-12-22")

    assert.deepEqual(
      records().map(record => [record.pasteId, record.handle, record.replicaCode]),
      [
        [links[0], "biavgc", "ABCDEFGHJK"],
        [links[1], undefined, undefined]
      ]
    )
  })

  it("should recognize an event listed with another name", async () => {
    const players = ["Ana", "Bia", "Caio"]
    const { run, records, listed } = setup({
      [SHEET_MD]: sheet("M-D", ...players.map((player, index) => ({ id: `MD${index}`, player, handle: "", date: "20 Dec 2026", event: "SG Ball League", placement: `Top ${index + 2}`, pokepaste: "" }))),
      [CALENDAR]: calendar(singapore),
      [SINGAPORE]: page(...["Ana", "Bia", "Caio", "Duda"].map((player, index) => ({ rank: index + 1, player, paste: "aaa" + index }))),
      ...Object.fromEntries([0, 1, 2, 3].map(index => [VR_PASTE(`aaa${index}`), vrPaste()]))
    })

    const { sources } = await run("2026-12-26")

    assert.deepEqual([sources["Victory Road"].added, sources["Victory Road"].notes], [1, ['"Singapore PBL 2027" já estava na lista como "SG Ball League"']])
    assert.deepEqual([...new Set(records().map(({ event }) => event))], ["SG Ball League"])
    assert.equal(listed().length, 4)
  })

  it("should correct the placement when the page changes", async () => {
    const { web, run, records } = setup({ [CALENDAR]: calendar(singapore), [SINGAPORE]: page({ ...bia, rank: 5 }), [VR_PASTE("aaa")]: vrPaste() })

    await run("2026-12-21")
    web[SINGAPORE] = page({ ...bia, rank: 2 })
    await run("2026-12-22")

    assert.deepEqual(
      records().map(({ name, placement }) => [name, placement]),
      [["biavgc's Singapore PBL 2027 Runner Up Team", "2nd"]]
    )
  })

  it("should not touch a team sent by a visitor or hidden by moderation", async () => {
    const { web, run, files, records } = setup({ [CALENDAR]: calendar(singapore), [SINGAPORE]: page(bia), [VR_PASTE("aaa")]: vrPaste({ evs: { hp: 32 } }) })
    const visitor = { name: "Mine", player: "Bia Lee", pasteId: "visitor001", regulation: "M-D", members: SPECIES.map(name => ({ name })), hasSps: false, createdAt: "2026-12-20T00:00:00.000Z", hidden: false, event: "Singapore PBL 2027" }

    files["teams/entries/visitor001.json"] = visitor
    files["api/pastes/visitor001"] = { showdown: showdown(), name: "Mine" }
    await run("2026-12-21")
    assert.deepEqual(records(), [visitor])

    files["collect/state.json"].owned.visitor001 = "victoryroad"
    files["collect/state.json"].events["2027-singapore-pbl"].seen = {}
    files["teams/entries/visitor001.json"] = { ...visitor, hidden: true }
    web[SINGAPORE] = page({ ...bia, rank: 2 })
    await run("2026-12-22")
    assert.deepEqual(records(), [{ ...visitor, hidden: true }])
  })

  it("should use MetaVGC only a week later, when Victory Road has no lists", async () => {
    const team = { division: "masters", placementNum: 1, player: " Bia Lee ", pokemon: LINEUP.map(({ species }) => ({ showdownName: species, item: "", evs: { hp: 32 }, moves: ["Protect"] })) }
    const stuttgart = { slug: "2027-stuttgart", name: "Stuttgart Regional", date: "20 Dec 2026" }
    const asked = []
    const { run, records } = setup({
      [CALENDAR]: calendar(stuttgart),
      "https://victoryroad.pro/2027-stuttgart/": eventPage("2027 Stuttgart Regional Championships", {}),
      [META_VGC]: body => {
        asked.push([body.tournament, body.division, body.offset])

        return body.division ? { total: 0, data: [] } : { total: 101, data: [{ ...team, placementNum: body.offset ? 65 : 1, player: body.offset ? "Late" : team.player }] }
      }
    })

    await run("2026-12-26")
    assert.deepEqual(asked, [])

    const { sources } = await run("2026-12-27")

    assert.deepEqual(asked, [
      ["2027-stuttgart-regional", undefined, 0],
      ["2027-stuttgart-regional", undefined, 100],
      ["2027-stuttgart-regional", "seniors", 0],
      ["2027-stuttgart-regional", "juniors", 0]
    ])
    assert.equal(sources.MetaVGC.added, 1)
    assert.deepEqual([records()[0].name, records()[0].hasSps], ["Bia Lee's Stuttgart Regional 2027 Champion Team", false])
  })

  it("should close an event without news after 14 days", async () => {
    const { run, files } = setup({ [CALENDAR]: calendar(singapore, { ...singapore, slug: "2027-empty", name: "Empty Regional" }), [SINGAPORE]: page(bia), [VR_PASTE("aaa")]: vrPaste() })

    await run("2026-12-21")
    await run("2027-01-03")
    const { sources } = await run("2027-01-04")

    assert.deepEqual([sources.Eventos.notes, sources.Eventos.problems], [["evento fechado: Singapore Premier Ball League"], ["Empty Regional terminou sem listas de times publicadas"]])
    assert.equal(files["collect/state.json"].events["2027-singapore-pbl"].closedAt, "2027-01-04")
    assert.ok(!(await run("2027-01-05")).requests.includes(SINGAPORE))
  })

  it("should try again the next day when a page or paste fails", async () => {
    const { web, run, records } = setup({ [CALENDAR]: calendar(singapore), [SINGAPORE]: page(bia), [VR_PASTE("aaa")]: new Error("reset") })

    assert.deepEqual((await run("2026-12-21")).sources["Victory Road"].problems, [`Singapore PBL 2027, Bia Lee: reset ${VR_PASTE("aaa")}`])

    web[VR_PASTE("aaa")] = vrPaste()
    assert.equal((await run("2026-12-22", { hasTime: () => false })).sources["Victory Road"].postponed, 1)

    web[SINGAPORE] = new Error("reset")
    assert.deepEqual((await run("2026-12-23")).sources.Eventos.problems, [`Singapore Premier Ball League: reset ${SINGAPORE}`])

    web[SINGAPORE] = page(bia)
    await run("2026-12-24")
    assert.equal(records().length, 1)
  })
})

describe("replica codes", () => {
  const nice = { slug: "2027-nice", name: "Nice Regional", date: "20 Dec 2026" }
  const NICE = "https://victoryroad.pro/2027-nice/"
  const code = { slug: "2027-nice", event: "Nice Regional Championships", player: "Bia Lee", code: "ABCDEFGHJK", paste: "sps" }
  const pages = { [CALENDAR]: calendar(nice), [NICE]: eventPage("2027 Nice Regional Championships", { "Top cut": [{ rank: 1, player: "Bia Lee", paste: "aaa" }] }), [VR_PASTE("aaa")]: vrPaste(), [VR_PASTE("sps")]: vrPaste({ evs: { hp: 32 } }) }

  it("should complete a published team once", async () => {
    const { run, records } = setup({ ...pages, [REPLICA]: replicaPage(code, { ...code, event: "Community Cup" }) })

    const { sources } = await run("2026-12-26")

    assert.deepEqual([sources["Replica codes"].updated, records()[0].replicaCode, records()[0].hasSps], [1, "ABCDEFGHJK", true])
    assert.equal((await run("2026-12-27")).sources["Replica codes"].updated, 0)
  })

  it("should ignore SPs of other Pokémon and leave for tomorrow a paste that does not fit", async () => {
    const other = { teams: [{ species: "Clefable", moves: [], evs: { hp: 32 } }] }
    const { web, run, records } = setup({ ...pages, [REPLICA]: replicaPage(code), [VR_PASTE("sps")]: new Error("reset") })

    assert.match((await run("2026-12-26")).sources["Replica codes"].problems[0], /^replica code de Bia Lee: reset/)
    assert.equal((await run("2026-12-27", { hasTime: () => false })).sources["Replica codes"].postponed, 1)

    web[VR_PASTE("sps")] = other
    await run("2026-12-28")

    assert.deepEqual([records()[0].replicaCode, records()[0].hasSps], ["ABCDEFGHJK", false])
  })
})

describe("refreshedPaths", () => {
  it("should clear each team, or every page when there are many", () => {
    assert.deepEqual(refreshedPaths(["a"]), ["/api/pastes/a", "/paste/a*"])
    assert.deepEqual(refreshedPaths(Array(11).fill("a")).slice(-2), ["/api/pastes/a", "/paste/*"])
  })
})
