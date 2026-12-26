import { pasteKey, teamEntryKey } from "../../lambda/core.mjs"
import { memoryStore } from "./memory-store.mjs"

export const SPECIES = ["Charizard", "Clefable", "Floette-Eternal", "Tatsugiri", "Tatsugiri-Droopy", "Aegislash"]
export const LINEUP = SPECIES.map(species => ({ species, moves: ["Protect"] }))

const SHEET = "https://docs.google.com/spreadsheets/d/1axlwmzPA49rYkqXh7zHvAtSP-TKbM0ijGYBPRflLSWw/export?format=csv&gid="
const HEADERS = { 0: "Team ID", 1: "Team Description", 3: "Full Name", 24: "Pokepaste", 29: "Date Shared", 30: "Tournament / Event", 31: "Rank", 35: "Owner", 37: "Pokemon Text for Copypasta" }
const COLUMN = { id: 0, description: 1, player: 3, pokepaste: 24, replicaCode: 28, date: 29, event: 30, placement: 31, handle: 35 }

export const SHEET_MC = `${SHEET}2001945654`
export const SHEET_MD = `${SHEET}1931060032`
export const CALENDAR = "https://victoryroad.pro/2027-season-calendar/"
export const CIRCUIT = "https://circuit.victoryroad.pro/"
export const REPLICA = "https://victoryroad.pro/champions-replica/"

const csvRow = cells => Array.from({ length: 43 }, (_, column) => `"${cells[column] ?? ""}"`).join(",")

export function sheet(regulation, ...rows) {
  return [csvRow({ 1: `VGCPastes Repository (Champions ${regulation})` }), csvRow({}), csvRow(HEADERS), ...rows.map(sheetRow)].join("\n")
}

function sheetRow({ species = SPECIES, items = [], ...fields }) {
  const cells = Object.fromEntries(Object.entries({ description: "Ana's Team", player: "Ana", handle: "ana_vgc", date: "19 Dec 2026", event: "-", placement: "-", ...fields }).map(([field, value]) => [COLUMN[field], value]))

  species.forEach((name, index) => {
    cells[37 + index] = name
    cells[7 + 3 * index] = items[index] ?? "No Item"
  })

  return csvRow(cells)
}

export function showdown(sets = LINEUP) {
  return sets
    .map(({ species, item, nature, evs, ability, moves }) =>
      [item ? `${species} @ ${item}` : species, ...(ability ? [`Ability: ${ability}`] : []), ...(evs ? [`EVs: ${evs}`] : []), ...(nature ? [`${nature} Nature`] : []), ...moves.map(move => `- ${move}`)].join("\n")
    )
    .join("\n\n")
}

export function calendar(...events) {
  return `<h2>Regional-level events</h2><table><tr><th>Date</th></tr>${events.map(({ slug, name, regulation = "M-D", date }) => `<tr><td>19-${date}</td><td><a href="https://victoryroad.pro/${slug}/">${name}</a></td><td></td><td>${regulation}</td></tr>`).join("")}</table>`
}

export function circuitHome(...events) {
  return events.map(({ slug, name, date, regulation = "M-D" }) => `<div class="row"><span class="row-date">${date}</span><span class="row-name">${name}</span><span>${regulation}</span><a href="/tournament/${slug}">Results</a></div>`).join("")
}

export function eventPage(title, sections) {
  return `<h1>${title}</h1>${Object.entries(sections)
    .map(([heading, players]) => `<h3>${heading}</h3><table class="infobox2 sortable">${players.map(eventRow).join("")}</table>`)
    .join("")}`
}

function eventRow({ rank, player, handle, paste, code = "" }) {
  return `<tr><td>${rank}</td><td></td><td></td><td><b>${player}</b>${handle ? `<a href="https://x.com/${handle}">x</a>` : ""}</td><td></td><td></td><td>${paste ? `<a href="https://www.vrpastes.com/${paste}">p</a>` : ""}</td><td>${code}</td></tr>`
}

export function circuitPage(title, ...players) {
  return `<h1>${title}</h1>${players.map(({ rank, player, paste }) => `<tr data-b="x"><td class="c-pos">${rank}</td><td><span class="jug">${player}<button></button></span></td><td><a class="team" href="https://www.vrpastes.com/${paste}"></a></td></tr>`).join("")}`
}

export function replicaPage(...teams) {
  const row = ({ slug, event, player, species = SPECIES, code, paste }) =>
    `<tr><td></td><td><b>${player}</b></td><td><a href="https://victoryroad.pro/${slug}/">${event}</a></td><td>${species.map(name => `<img title="${name}">`).join("")}</td><td>${code}</td><td>${paste ? `<a href="https://www.vrpastes.com/${paste}">p</a>` : ""}</td></tr>`

  return `<h2>Teams</h2><table class="infobox2 sortable">${teams.map(row).join("")}</table><h2>Past formats</h2><table class="infobox2 sortable">${row({ slug: "2026-old", event: "Old Regional", player: "Old", code: "AAAAAAAAAA" })}</table>`
}

export function fakeWeb(pages) {
  const requests = []

  return {
    requests,
    request: async (url, { body } = {}) => {
      requests.push(url)

      const found = typeof pages[url] === "function" ? pages[url](body && JSON.parse(body)) : pages[url]

      if (found instanceof Error) throw found
      if (found === undefined) return { ok: false, status: 404 }

      return { ok: true, status: 200, text: async () => found, json: async () => structuredClone(found) }
    }
  }
}

export function memoryPastes(files, { conflicts = 0 } = {}) {
  const putIfAbsent = async (key, value) => {
    if (files[key]) return false

    files[key] = structuredClone(value)

    return true
  }
  const put = async (key, value) => {
    files[key] = structuredClone(value)
  }
  const indexKey = regulation => `api/teams/index/${regulation.toLowerCase()}.json`

  return {
    get: async id => structuredClone(files[pasteKey(id)] ?? null),
    putPaste: (id, paste) => put(pasteKey(id), paste),
    putIfAbsent: (id, paste) => putIfAbsent(pasteKey(id), paste),
    getEntry: async id => structuredClone(files[teamEntryKey(id)] ?? null),
    putEntry: (id, entry) => put(teamEntryKey(id), entry),
    putEntryIfAbsent: (id, entry) => putIfAbsent(teamEntryKey(id), entry),
    getIndex: async regulation => ({ index: structuredClone(files[indexKey(regulation)] ?? []), version: "v" }),
    replaceIndex: async (regulation, index) => {
      if (conflicts-- > 0) return false

      await put(indexKey(regulation), index)

      return true
    }
  }
}

export function emptyFiles() {
  return { "collect/state.json": { vgcpastes: {}, events: {}, owned: {}, replica: {}, problems: {} } }
}

export function storeOf(files) {
  return memoryStore(files)
}
