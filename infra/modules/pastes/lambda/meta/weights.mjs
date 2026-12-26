import { toId } from "./names.mjs"

const HALF_LIFE_DAYS = 14
const DAY_MS = 86400000
const MAJOR_EVENT = /\b(Regional|International|World Championships|Worlds|Global Challenge|LAIC|EUIC|NAIC|OCIC|SPE|PBL)\b/
const VR_CHALLENGE = /^VR \w+ Challenge\b/

export const WEIGHTS = { major: 4, vrChallenge: 3, limitlessLarge: 2, limitless: 1, limitlessSmall: 0.5, community: 1 }

export function teamCategory({ source, event, players }) {
  if (source === "limitless") {
    if (players >= 128) return "limitlessLarge"
    if (players >= 32) return "limitless"

    return "limitlessSmall"
  }

  if (MAJOR_EVENT.test(event ?? "")) return "major"
  if (VR_CHALLENGE.test(event ?? "")) return "vrChallenge"

  return "community"
}

export function recency(date, today) {
  const age = Math.max(0, (Date.parse(today) - Date.parse(date)) / DAY_MS)

  return 0.5 ** (age / HALF_LIFE_DAYS)
}

export function teamKey({ members }) {
  return members
    .map(({ base, item }) => `${toId(base)}@${toId(item)}`)
    .sort()
    .join("|")
}

export function weighTeams(teams, today, weights = WEIGHTS) {
  const valid = teams.filter(({ members }) => members.length > 0 && members.every(({ base }) => base))
  const inTournaments = new Set(valid.filter(team => teamCategory(team) !== "community").map(teamKey))
  const best = new Map()

  valid.forEach(team => {
    const category = teamCategory(team)
    const lineup = teamKey(team)

    if (category === "community" && inTournaments.has(lineup)) return

    const key = `${toId(team.player) || team.id}#${lineup}`
    const weight = weights[category] * recency(team.date, today)

    if (weight > (best.get(key)?.weight ?? 0)) best.set(key, { ...team, category, weight })
  })

  return [...best.values()]
}
