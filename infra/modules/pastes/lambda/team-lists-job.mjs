import { packOpeningTeams, packTeams, sortCommunityTeams } from "./team-list.mjs"

const INDEX_KEY = /^api\/teams\/index\/([a-z]-[a-z])\.json$/
const MAX_ROUNDS = 5

export function openingListKey(regulation) {
  return `api/teams/index/first/${regulation.toLowerCase()}.json`
}

export function fullListKey(regulation) {
  return `api/teams/index/all/${regulation.toLowerCase()}.json`
}

export async function buildTeamLists({ store, key }) {
  const slug = INDEX_KEY.exec(key)?.[1]

  if (!slug) return null

  const regulation = slug.toUpperCase()
  let current = await store.readIndex(key)

  for (let round = 0; round < MAX_ROUNDS; round++) {
    const teams = sortCommunityTeams(current.index)

    await Promise.all([store.putList(fullListKey(regulation), packTeams(regulation, teams)), store.putList(openingListKey(regulation), packOpeningTeams(regulation, teams))])

    const latest = await store.readIndex(key)

    if (latest.version === current.version) return { regulation, teams: teams.length }

    current = latest
  }

  throw new Error(`The ${regulation} list kept changing`)
}
