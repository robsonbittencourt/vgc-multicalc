import { nameKey } from "./text.mjs"

const TEAMS_URL = "https://metavgc.com/api/vgc/teams"
const PAGE_SIZE = 100
const MAX_RANK = 64
const MAX_PLAYER_LENGTH = 40
const DIVISIONS = [{ id: "masters" }, { id: "seniors", label: "Seniors" }, { id: "juniors", label: "Juniors" }]

export function metaVgcSlug(title) {
  return nameKey(title.replace(/ Championships?$/, ""))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export async function metaVgcEntries(title, downloads) {
  const tournament = metaVgcSlug(title)
  const entries = []

  for (const division of DIVISIONS) entries.push(...(await divisionTeams(tournament, division, downloads)).map(team => entryOf(team, division)))

  return entries
}

async function divisionTeams(tournament, { id }, downloads) {
  const teams = []

  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { total, data } = await downloads.postJson(TEAMS_URL, { tournament, noSlugsLimit: true, limit: PAGE_SIZE, offset, ...(id === "masters" ? {} : { division: id }) })

    teams.push(...data.filter(({ division, placementNum }) => division === id && placementNum >= 1 && placementNum <= MAX_RANK))

    if (!data.length || offset + PAGE_SIZE >= total || data.at(-1).placementNum > MAX_RANK) return teams.sort((first, second) => first.placementNum - second.placementNum)
  }
}

function entryOf({ placementNum, player, pokemon }, { id, label }) {
  return {
    division: id,
    label,
    rank: placementNum,
    player: player.trim().slice(0, MAX_PLAYER_LENGTH),
    sets: pokemon.map(({ showdownName, item, ability, nature, moves }) => ({ species: showdownName, item: item || undefined, ability: ability || undefined, nature: nature || undefined, moves: moves ?? [] }))
  }
}
