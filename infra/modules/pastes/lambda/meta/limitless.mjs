import { toId } from "./names.mjs"
import { inParallel } from "./parallel.mjs"
import { tournamentRegulation } from "./regulations.mjs"

const API = "https://play.limitlesstcg.com/api/tournaments"
const PAGE_SIZE = 100
const MAX_ATTEMPTS = 5
const DEFAULT_WAIT_SECONDS = 60
const FINISHED_AFTER_MS = 36 * 60 * 60 * 1000
const CATALOG_KEY = "meta/limitless/tournaments.json"

const wait = seconds => new Promise(done => setTimeout(done, seconds * 1000))

function standingsKey(id) {
  return `meta/limitless/standings/${id}.json`
}

export function limitlessClient({ fetchPage = fetch, pause = wait } = {}) {
  return async function get(url) {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const response = await fetchPage(url)
      const [, remaining, reset] = (response.headers.get("ratelimit") ?? "").match(/r=(\d+); t=(\d+)/) ?? []
      const secondsToReset = Number(reset ?? DEFAULT_WAIT_SECONDS) + 1

      if (response.status === 429) {
        await pause(secondsToReset)
        continue
      }

      if (!response.ok) throw new Error(`${response.status} ${url}`)

      const body = await response.json()

      if (remaining === "0") await pause(secondsToReset)

      return body
    }

    throw new Error(`Rate limit: ${url}`)
  }
}

export async function updateLimitless({ store, get, since, now }) {
  const catalog = (await store.getJson(CATALOG_KEY)) ?? {}

  await listNewTournaments(catalog, get, since)

  const pending = Object.values(catalog).filter(tournament => !tournament.downloaded && now - Date.parse(tournament.date) > FINISHED_AFTER_MS)
  const failures = []
  const downloaded = []

  for (const tournament of pending) {
    try {
      await store.putJson(standingsKey(tournament.id), await get(`${API}/${tournament.id}/standings`))
      tournament.downloaded = true
      await store.putJson(CATALOG_KEY, catalog)
      downloaded.push({ name: tournament.name, players: tournament.players })
    } catch (error) {
      failures.push(`${tournament.name}: ${error.message}`)
    }
  }

  await store.putJson(CATALOG_KEY, catalog)

  return { total: Object.keys(catalog).length, downloaded, failures }
}

async function listNewTournaments(catalog, get, since) {
  for (let page = 1; ; page++) {
    const tournaments = await get(`${API}?game=VGC&limit=${PAGE_SIZE}&page=${page}`)
    const allKnown = tournaments.every(({ id }) => catalog[id]?.downloaded)

    tournaments.filter(({ date }) => date >= since).forEach(tournament => (catalog[tournament.id] = { ...catalog[tournament.id], ...tournament }))

    if (allKnown || tournaments.at(-1).date < since) return
  }
}

export async function limitlessTeams({ store, regulation, normalize }) {
  const catalog = (await store.getJson(CATALOG_KEY)) ?? {}
  const teams = []
  const skipped = { notDownloaded: 0, withoutLists: 0, otherRegulation: [] }
  let tournaments = 0

  const all = Object.values(catalog)
  const standings = await inParallel(all, ({ id, downloaded }) => (downloaded ? store.getJson(standingsKey(id)) : null))

  for (const [index, tournament] of all.entries()) {
    if (!tournament.downloaded) {
      skipped.notDownloaded++
      continue
    }

    const players = standings[index].filter(player => player.decklist)

    if (!players.length) {
      skipped.withoutLists++
      continue
    }

    tournament.regulation = tournamentRegulation(
      tournament.name,
      players.map(({ decklist }) => decklist.map(({ id }) => toId(id)))
    )

    if (tournament.regulation !== regulation) {
      skipped.otherRegulation.push({ name: tournament.name, regulation: tournament.regulation, teams: players.length })
      continue
    }

    tournaments++

    players.forEach(player =>
      teams.push({
        source: "limitless",
        id: `${tournament.id}/${player.player}`,
        event: tournament.name,
        players: tournament.players,
        player: player.player,
        playerName: player.name || player.player,
        placement: player.placing,
        date: tournament.date.slice(0, 10),
        members: player.decklist.map(pokemon => normalize({ species: pokemon.id, item: pokemon.item, ability: pokemon.ability, nature: pokemon.nature, moves: pokemon.attacks }))
      })
    )
  }

  await store.putJson(CATALOG_KEY, catalog)

  return { teams, tournaments, skipped }
}
