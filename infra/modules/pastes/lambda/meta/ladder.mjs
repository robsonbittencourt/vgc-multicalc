import { toId } from "./names.mjs"
import { inParallel } from "./parallel.mjs"

const API = "https://championsbattledata.com/api"

const LADDER_KEY = "meta/ladder.json"

const LADDER_IDS = {
  aegislashshield: "aegislash",
  maushold: "mausholdfour"
}

export async function ladderData({ store, pokemon, day, getJson, warn }) {
  const saved = await store.getJson(LADDER_KEY)

  if (saved?.day === day) return saved

  try {
    const ladder = await downloadLadder(pokemon, day, getJson)

    await store.putJson(LADDER_KEY, ladder)

    return ladder
  } catch (error) {
    if (!saved) throw error

    warn(`Ladder unavailable (${error.message}), using the data of ${saved.day}`)

    return saved
  }
}

async function downloadLadder(pokemon, day, getJson) {
  const ranking = await ladderRanking(getJson)
  const ranked = new Set(ranking)
  const ids = [...new Set(pokemon.map(toId))].filter(id => ranked.has(ladderId(id)))
  const entries = await inParallel(ids, async id => [id, ladderPokemon((await getJson(`${API}/battle/Doubles/${ladderId(id)}`)).rows)])

  return { day, ranking, pokemon: Object.fromEntries(entries) }
}

async function ladderRanking(getJson) {
  const { rankings } = await getJson(`${API}/rankings?format=Doubles`)

  return rankings.map(({ showdownId }) => showdownId)
}

export function ladderId(id) {
  return LADDER_IDS[id] ?? id
}

export function ladderPokemon(rows) {
  const named = category => rows.filter(row => row.category === category && row.percentage_value).map(row => ({ name: row.name, percentage: row.percentage_value }))

  return {
    natures: named("stat_alignment"),
    items: named("held_item"),
    moves: named("move"),
    spreads: rows
      .filter(row => row.category === "stat_points" && row.percentage_value)
      .map(row => ({ percentage: row.percentage_value, sps: { hp: row.hp_points, atk: row.attack_points, def: row.defense_points, spa: row.sp_atk_points, spd: row.sp_def_points, spe: row.speed_points } }))
  }
}
