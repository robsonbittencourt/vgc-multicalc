import { createHash } from "node:crypto"
import { toId } from "./meta/names.mjs"
import { packOpeningTeams, packTeams, sortCommunityTeams, teamsByWeek } from "./team-list.mjs"

const INDEX_KEY = /^api\/teams\/index\/([a-z]-[a-z])\.json$/
const MAX_ROUNDS = 5
const UNUSED_PART_DAYS = 7
const DAY_MS = 86400000

export function openingListKey(regulation) {
  return `api/teams/index/first/${regulation.toLowerCase()}.json`
}

export function fullListKey(regulation) {
  return `api/teams/index/all/${regulation.toLowerCase()}.json`
}

function partsPrefix(regulation) {
  return `api/teams/index/parts/${regulation.toLowerCase()}/`
}

export function partKey(regulation, part) {
  return `${partsPrefix(regulation)}${part}.json`
}

export async function buildTeamLists({ store, gameData, key, now }) {
  const slug = INDEX_KEY.exec(key)?.[1]

  if (!slug) return null

  const regulation = slug.toUpperCase()
  const megaOf = ({ name, item }) => gameData.megaForms[`${toId(name)}|${toId(item)}`]
  let current = await store.readIndex(key)

  for (let round = 0; round < MAX_ROUNDS; round++) {
    const teams = sortCommunityTeams(current.index)

    const parts = await writeParts(store, regulation, teams)

    await Promise.all([store.putList(fullListKey(regulation), packTeams(regulation, teams)), store.putList(openingListKey(regulation), packOpeningTeams(regulation, teams, megaOf, parts))])

    const latest = await store.readIndex(key)

    if (latest.version === current.version) {
      await deleteOldParts({ store, regulation, parts, now })

      return { regulation, teams: teams.length }
    }

    current = latest
  }

  throw new Error(`The ${regulation} list kept changing`)
}

async function writeParts(store, regulation, teams) {
  const saved = new Set((await store.listParts(partsPrefix(regulation))).map(({ key }) => key))
  const parts = teamsByWeek(teams).map(week => {
    const text = JSON.stringify(packTeams(regulation, week))

    return { name: createHash("sha256").update(text).digest("hex").slice(0, 16), text }
  })

  await Promise.all(parts.filter(({ name }) => !saved.has(partKey(regulation, name))).map(({ name, text }) => store.putPart(partKey(regulation, name), text)))

  return parts.map(({ name }) => name)
}

async function deleteOldParts({ store, regulation, parts, now }) {
  const used = new Set(parts.map(part => partKey(regulation, part)))
  const saved = await store.listParts(partsPrefix(regulation))

  await Promise.all(saved.filter(({ key, modified }) => !used.has(key) && now - modified > UNUSED_PART_DAYS * DAY_MS).map(({ key }) => store.deletePart(key)))
}
