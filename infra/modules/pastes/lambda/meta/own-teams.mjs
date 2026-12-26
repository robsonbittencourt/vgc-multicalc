import { pasteKey } from "../core.mjs"
import { inParallel } from "./parallel.mjs"

export const VGCPASTES_SOURCE = "vgcpastes"
export const LIMITLESS_SOURCE = "limitless"

const ENTRIES_PREFIX = "teams/entries/"
const STAT_IDS = { HP: "hp", Atk: "atk", Def: "def", SpA: "spa", SpD: "spd", Spe: "spe" }
const NO_SPS = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 }

export function parseShowdownTeam(showdown) {
  return showdown
    .replace(/\r/g, "")
    .split(/\n\s*\n/)
    .map(block =>
      block
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean)
    )
    .filter(lines => lines.length)
    .map(parseSet)
}

function parseSet([header, ...lines]) {
  const [identity, item] = header.split(" @ ")
  const withoutGender = identity.replace(/\s*\((?:M|F|N)\)\s*$/, "")
  const evs = lines.find(line => line.startsWith("EVs:"))

  return {
    species: withoutGender.match(/\(([^)]+)\)\s*$/)?.[1] ?? withoutGender.trim(),
    item: item?.trim(),
    ability: lines
      .find(line => line.startsWith("Ability:"))
      ?.slice(8)
      .trim(),
    nature: lines.find(line => /^\S+ Nature$/.test(line))?.split(" ")[0],
    moves: lines.filter(line => line.startsWith("-")).map(line => line.slice(1).trim()),
    sps: evs ? parseSps(evs.slice(4)) : null
  }
}

function parseSps(text) {
  const sps = { ...NO_SPS }

  text.split("/").forEach(part => {
    const [value, label] = part.trim().split(/\s+/)

    if (STAT_IDS[label]) sps[STAT_IDS[label]] = Number(value)
  })

  return validSps(sps)
}

export function validSps(sps) {
  const values = Object.values(sps ?? {})
  const total = values.reduce((sum, value) => sum + value, 0)

  return total > 0 && total <= 66 && values.every(value => value <= 32) ? sps : null
}

export async function ownTeams({ store, regulation, normalize }) {
  const keys = await store.listKeys(ENTRIES_PREFIX)
  const records = await inParallel(keys, key => store.getJson(key))
  const counted = records.filter(record => record?.regulation === regulation && isCounted(record))

  return inParallel(counted, async record => {
    const paste = await store.getJson(pasteKey(record.pasteId))

    if (!paste) throw new Error(`Paste ${record.pasteId} not found`)

    return {
      source: "own",
      id: record.pasteId,
      event: record.event ?? null,
      players: null,
      player: record.player,
      placement: record.placement ?? null,
      date: record.createdAt.slice(0, 10),
      members: parseShowdownTeam(paste.showdown).map(normalize)
    }
  })
}

function isCounted(record) {
  if (record.source === LIMITLESS_SOURCE) return false

  return !record.hidden || record.source === VGCPASTES_SOURCE
}
