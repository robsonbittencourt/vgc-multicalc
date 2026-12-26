import { decodeEntities, isoDate, plainText } from "./text.mjs"

const VR_SITE = "https://victoryroad.pro"
const CIRCUIT_SITE = "https://circuit.victoryroad.pro"
const CALENDAR_SECTIONS = [/World Championships$/, /^International Championships$/, /^Regional-level events$/, /^Global ladder competitions$/, /^Victory Road events$/]
const SEASON_START_MONTH = 9
const MAX_RANK = 64
const MAX_CIRCUIT_RANK = 32
const MAX_PLAYER_LENGTH = 40
const HANDLE = /^[A-Za-z0-9_]{1,15}$/
const REPLICA_CODE = /^[A-Z0-9]{10}$/
const DIVISIONS = [
  { id: "masters", headings: [/^Top cut/, /Swiss rounds/, /^Teams and results$/] },
  { id: "seniors", label: "Seniors", headings: [/^Seniors? (Top|Champion)/] },
  { id: "juniors", label: "Juniors", headings: [/^Juniors? (Top|Champion)/] }
]
const OFFICIAL_EVENT = /\b(worlds?|international|regional|global challenge)\b/i
const PAST_FORMATS = /^Past formats$/

export const CIRCUIT_URL = `${CIRCUIT_SITE}/`
export const REPLICA_URL = `${VR_SITE}/champions-replica/`

export function calendarUrl(today) {
  const [year, month] = today.split("-").map(Number)

  return `${VR_SITE}/${month >= SEASON_START_MONTH ? year + 1 : year}-season-calendar/`
}

export function eventUrl(slug) {
  return `${VR_SITE}/${slug}/`
}

export function circuitEventUrl(slug) {
  return `${CIRCUIT_SITE}/tournament/${slug}`
}

export function calendarEvents(html) {
  const events = []
  let section = ""
  let subsection = ""

  for (const [, level, title, table] of html.matchAll(/<(h[23])[^>]*>(.*?)<\/h[23]>|<table[^>]*>(.*?)<\/table>/gs)) {
    if (level === "h2") [section, subsection] = [plainText(title), ""]
    else if (level === "h3") subsection = plainText(title)
    else if (CALENDAR_SECTIONS.some(pattern => pattern.test(section) || pattern.test(subsection))) events.push(...tableRows(table).map(calendarEvent).filter(Boolean))
  }

  return events
}

function calendarEvent(cells) {
  const slug = cells[1]?.match(/href="https:\/\/victoryroad\.pro\/([^"/]+)\/?"/)?.[1]
  const [, day, month, year] = plainText(cells[0]).match(/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})\s*$/) ?? []

  if (!slug || !day) return null

  return { slug, name: plainText(cells[1]), regulation: regulationIn(plainText(cells[3] ?? "")), date: isoDate(day, month, year) }
}

export function circuitEvents(html) {
  return html
    .split('<div class="row">')
    .slice(1)
    .map(row => {
      const slug = row.match(/href="\/tournament\/([^"]+)"/)?.[1]
      const [, day, month] = plainText(row.match(/class="row-date">(.*?)</s)?.[1] ?? "").match(/^(\d{1,2}) ([A-Za-z]+)/) ?? []
      const year = slug?.match(/(\d{2})(?:-\d+)?$/)?.[1]

      return slug && day && year ? { slug, name: plainText(row.match(/class="row-name">(.*?)</s)[1]), regulation: regulationIn(row), date: isoDate(day, month, `20${year}`) } : null
    })
    .filter(Boolean)
}

function regulationIn(text) {
  return text.match(/\bM-[A-Z]\b/)?.[0]
}

export function pageTitle(html) {
  return plainText(html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? html.match(/<title>(.*?)<\/title>/s)?.[1] ?? "").replace(/\s+[–-]\s+Victory Road$/, "")
}

export function eventEntries(html) {
  const tables = sectionTables(html)

  return DIVISIONS.flatMap(({ id, label, headings }) =>
    tables
      .filter(({ heading }) => headings.some(pattern => pattern.test(heading)))
      .flatMap(({ table }) => tableRows(table))
      .filter(cells => cells.length >= 8)
      .map(cells => {
        const code = plainText(cells[7]).replace(/\s+/g, "")

        return {
          division: id,
          label,
          rank: Number(plainText(cells[0])),
          player: plainText(cells[3].match(/<b>(.*?)<\/b>/s)?.[1] ?? cells[3].split(/<br\s*\/?>/)[0]).slice(0, MAX_PLAYER_LENGTH),
          handle: handleIn(cells[3]),
          paste: vrPasteId(cells[6]),
          replicaCode: REPLICA_CODE.test(code) ? code : undefined
        }
      })
      .filter(({ rank, player }) => player && rank >= 1 && rank <= MAX_RANK)
  )
}

function sectionTables(html) {
  const tables = []
  let heading = ""

  for (const [, title, table] of html.matchAll(/<h[2-4][^>]*>(.*?)<\/h[2-4]>|<table class="infobox2 sortable"[^>]*>(.*?)<\/table>/gs)) {
    if (title !== undefined) heading = plainText(title)
    else tables.push({ heading, table })
  }

  return tables
}

function tableRows(table) {
  return [...table.matchAll(/<tr.*?<\/tr>/gs)].map(([row]) => [...row.matchAll(/<td[^>]*>(.*?)<\/td>/gs)].map(([, cell]) => cell)).filter(cells => cells.length)
}

export function circuitEntries(html) {
  return [...html.matchAll(/<tr data-b=.*?<\/tr>/gs)]
    .map(([row]) => ({
      division: "masters",
      rank: Number(row.match(/<td class="c-pos">(\d+)/)?.[1]),
      player: plainText(row.match(/<span class="jug">(.*?)(?:<button|<\/span>)/s)?.[1] ?? "").slice(0, MAX_PLAYER_LENGTH),
      paste: vrPasteId(row.match(/<a class="team" href="([^"]+)"/)?.[1])
    }))
    .filter(({ rank, player }) => player && rank >= 1 && rank <= MAX_CIRCUIT_RANK)
}

export function replicaEntries(html) {
  const entries = []

  for (const { heading, table } of sectionTables(html)) {
    if (PAST_FORMATS.test(heading)) break

    entries.push(...tableRows(table).map(replicaEntry).filter(Boolean))
  }

  return entries
}

function replicaEntry(cells) {
  if (cells.length < 6) return null

  const slug = cells[2].match(/href="https:\/\/victoryroad\.pro\/([^"/]+)\/?"/)?.[1]
  const event = plainText(cells[2].match(/<a[^>]*>(.*?)<\/a>/s)?.[1] ?? "")
  const replicaCode = plainText(cells[4]).replace(/\s+/g, "")

  if (!slug || !OFFICIAL_EVENT.test(event) || !REPLICA_CODE.test(replicaCode)) return null

  return {
    slug,
    event,
    player: plainText(cells[1].match(/<b>(.*?)<\/b>/s)?.[1] ?? cells[1]),
    handle: handleIn(cells[1]),
    species: [...cells[3].matchAll(/title="([^"]+)"/g)].map(([, title]) => decodeEntities(title)),
    replicaCode,
    paste: vrPasteId(cells[5])
  }
}

function handleIn(html) {
  const handle = html.match(/(?:x|twitter)\.com\/([A-Za-z0-9_]+)/)?.[1]

  return HANDLE.test(handle ?? "") ? handle : undefined
}

function vrPasteId(html) {
  return html?.match(/vrpastes\.com\/([A-Za-z0-9]+)/)?.[1]
}
