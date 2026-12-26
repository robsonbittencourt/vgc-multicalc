import { sha256Hex } from "../core.mjs"
import { VGCPASTES_SOURCE } from "../meta/own-teams.mjs"
import { PostponedError } from "./downloads.mjs"
import { parseTeam, showdownText } from "./sets.mjs"
import { daysBetween, decodeEntities, isoDate, nameKey, parseCsv } from "./text.mjs"

const SHEET_URL = "https://docs.google.com/spreadsheets/d/1axlwmzPA49rYkqXh7zHvAtSP-TKbM0ijGYBPRflLSWw/export?format=csv&gid="
const HEADER_ROW = 2
const HEADERS = { 0: "Team ID", 1: "Team Description", 3: "Full Name", 24: "Pokepaste", 29: "Date Shared", 30: "Tournament / Event", 31: "Rank", 35: "Owner", 37: "Pokemon Text" }
const COLUMNS = { id: 0, description: 1, player: 3, items: [7, 10, 13, 16, 19, 22], pokepaste: 24, replicaCode: 28, date: 29, event: 30, placement: 31, handle: 35, species: [37, 38, 39, 40, 41, 42] }
const USED_COLUMNS = Object.values(COLUMNS).flat()
const NOT_EVENTS = new Set(["video"])
const MEGA_BY_PASTE_SPECIES = { "Meowstic-Mega": { Meowstic: "Meowstic-M-Mega", "Meowstic-M": "Meowstic-M-Mega", "Meowstic-F": "Meowstic-F-Mega" } }
const HIDE_AFTER_DAYS = 14
const MAX_GONE = 5
const MAX_GONE_SHARE = 0.1
const MAX_PASTE_NAME = 60

export async function collectVgcPastes({ library, state, downloads, names, regulation, today, report }) {
  const rows = sheetRows(await downloads.text(`${SHEET_URL}${regulation.sheet}`), regulation.id)
  const saved = (state.vgcpastes[regulation.id] ??= {})
  const linked = new Set(Object.values(saved).map(({ pasteId }) => pasteId))

  for (const row of rows) {
    const id = cell(row, "id")
    const fingerprint = sha256Hex(JSON.stringify(USED_COLUMNS.map(column => row[column])))
    const known = saved[id]

    if (known) await returned(known, { library, report })
    if (known?.fingerprint === fingerprint) continue

    try {
      const team = await sheetTeam(row, { downloads, names, regulation: regulation.id, onNote: report.note })

      saved[id] = { ...known, pasteId: await publishRow({ id, team, known, linked, library, report }), fingerprint }
      linked.add(saved[id].pasteId)
    } catch (error) {
      if (error instanceof PostponedError) report.postponed++
      else report.problem(`${id}: ${error.message}`)
    }
  }

  await hideGone({ rows, saved, library, today, regulation: regulation.id, report })
}

async function publishRow({ id, team, known, linked, library, report }) {
  const current = known && library.get(known.pasteId)

  if (current && (sameTeam(current, team) || current.source !== VGCPASTES_SOURCE)) {
    if (await library.enrich(current, team, { replace: current.source === VGCPASTES_SOURCE })) report.updated++

    return current.pasteId
  }

  const match = library.find(team, linked)

  if (match) {
    if (await library.enrich(match, team)) report.updated++

    return match.pasteId
  }

  const { pasteId, added } = await library.add(team, `vgcpastes/${id}/${nameKey(team.player)}/${team.date}`, VGCPASTES_SOURCE)

  if (added) report.added++

  return pasteId
}

function sameTeam(record, team) {
  return nameKey(record.player) === nameKey(team.player) || record.createdAt === team.createdAt || record.name === team.name
}

async function returned(known, { library, report }) {
  delete known.goneSince

  if (!known.hiddenByCollector) return

  delete known.hiddenByCollector

  if (await library.setHidden(library.get(known.pasteId), false)) report.updated++
}

async function hideGone({ rows, saved, library, today, regulation, report }) {
  const present = new Set(rows.map(row => cell(row, "id")))
  const gone = Object.entries(saved).filter(([id, { hiddenByCollector }]) => !present.has(id) && !hiddenByCollector)

  if (gone.length > Math.max(MAX_GONE, Object.keys(saved).length * MAX_GONE_SHARE)) {
    report.problem(`${gone.length} times da ${regulation} sumiram da planilha de uma vez; nenhum foi escondido`)

    return
  }

  for (const [, entry] of gone) {
    entry.goneSince ??= today

    const record = library.get(entry.pasteId)

    if (daysBetween(entry.goneSince, today) < HIDE_AFTER_DAYS || record?.source !== VGCPASTES_SOURCE || record.hidden) continue

    entry.hiddenByCollector = true
    await library.setHidden(record, true)
    report.hidden++
  }
}

function sheetRows(csv, regulation) {
  const rows = parseCsv(csv ?? "")
  const title = rows[0]?.join(" ").match(/\(Champions ([A-Z]-[A-Z])\)/)?.[1]
  const wrong = Object.entries(HEADERS).find(([column, label]) => !rows[HEADER_ROW]?.[column]?.startsWith(label))

  if (title !== regulation) throw new Error(`a planilha da ${regulation} tem o título ${title ?? "desconhecido"}`)
  if (wrong) throw new Error(`a coluna "${wrong[1]}" da planilha da ${regulation} mudou de lugar`)

  return rows.slice(HEADER_ROW + 1).filter(row => row.length > COLUMNS.species.at(-1) && cell(row, "id"))
}

function cell(row, column) {
  return decodeEntities(row[COLUMNS[column]]).trim()
}

function present(value) {
  return value && value !== "-" && value !== "None" ? value : undefined
}

async function sheetTeam(row, { downloads, names, regulation, onNote }) {
  const id = cell(row, "id")
  const listed = COLUMNS.species.map((column, index) => {
    const written = row[column].trim()

    return { name: MEGA_BY_PASTE_SPECIES[written] ? written : names.pokemon(written, id), item: names.item(row[COLUMNS.items[index]], id) }
  })
  const date = sheetDate(cell(row, "date"))
  const event = present(cell(row, "event"))
  const pokepaste = cell(row, "pokepaste").match(/pokepast\.es\/([0-9a-f]+)/i)?.[1]
  const paste = pokepaste ? await downloads.pokepaste(pokepaste) : null
  const { members, sets } = linkSets(listed, paste ? parseTeam(paste.paste).map(set => names.set(set, id)) : [], message => onNote(`${id}: ${message}`))
  const name = cell(row, "description")

  return {
    name,
    pasteName: shortName(name),
    player: cell(row, "player"),
    handle: cell(row, "handle") || undefined,
    regulation,
    event: event && !NOT_EVENTS.has(event.toLowerCase()) ? event : undefined,
    placement: present(cell(row, "placement"))?.replace(/^Runner Up\b/i, "2nd"),
    replicaCode: present(cell(row, "replicaCode")),
    date,
    createdAt: `${date}T00:00:00.000Z`,
    members: members.map(({ name: species, item }) => (item ? { name: species, item } : { name: species })),
    showdown: showdownText(sets),
    source: VGCPASTES_SOURCE
  }
}

function sheetDate(value) {
  const [, day, month, year] = value.match(/^(\d{1,2})(?:st|nd|rd|th)? ([A-Za-z]+) (\d{4})$/) ?? []
  const date = day && isoDate(day, month, year)

  if (!date) throw new Error(`data desconhecida "${value}"`)

  return date
}

function shortName(name) {
  if (name.length <= MAX_PASTE_NAME) return name

  const cut = name.slice(0, MAX_PASTE_NAME + 1)

  return cut.slice(0, cut.lastIndexOf(" ")).trim()
}

function linkSets(members, sets, onNote) {
  const free = [...sets]
  const linked = members.map(member => {
    const exact = free.findIndex(set => set.species === member.name)
    const index = exact >= 0 ? exact : free.findIndex(set => sameSpecies(member.name, set.species))

    return index < 0 ? null : { member, set: free.splice(index, 1)[0] }
  })
  const unmatched = linked.filter(pair => !pair).length

  if (unmatched === 1 && free.length === 1) {
    const index = linked.indexOf(null)
    const [set] = free

    onNote(`a planilha tem ${members[index].name} e o paste tem ${set.species}; usado o paste`)
    linked[index] = { member: { name: set.species, item: set.item }, set }
  } else if (unmatched) {
    if (sets.length) onNote("o paste não corresponde à planilha; usados só os Pokémon e itens da planilha")

    return { members, sets: members.map(({ name, item }) => ({ species: name, item, moves: [] })) }
  }

  return {
    members: linked.map(({ member, set }) => ({ name: MEGA_BY_PASTE_SPECIES[member.name]?.[set.species] ?? member.name, item: set.item ?? member.item })),
    sets: linked.map(({ member, set }) => ({ ...set, item: set.item ?? member.item }))
  }
}

function sameSpecies(member, pasteSpecies) {
  const base = member.replace(/-Mega(-[XYZ])?$/, "")

  return member === pasteSpecies || base === pasteSpecies || pasteSpecies.startsWith(`${base}-`) || base.startsWith(`${pasteSpecies}-`)
}
