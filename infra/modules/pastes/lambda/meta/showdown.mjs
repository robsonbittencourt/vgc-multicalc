const STATS_URL = "https://www.smogon.com/stats"
const STAT_ORDER = ["hp", "atk", "def", "spa", "spd", "spe"]

export async function showdownData({ store, regulation, start, day, normalize, getText }) {
  for (const month of closedMonths(start, day)) {
    const key = `meta/showdown/${regulation.toLowerCase()}-${month}.json`
    const cached = await store.getJson(key)

    if (cached) return cached

    const file = await chaosFile(month, regulation, getText)

    if (!file) continue

    const showdown = { month, format: file.replace(/-0\.json$/, ""), pokemon: showdownPokemon(JSON.parse(await getText(`${STATS_URL}/${month}/chaos/${file}`)).data, normalize) }

    await store.putJson(key, showdown)

    return showdown
  }

  return null
}

export function closedMonths(start, day) {
  const first = start.slice(0, 7)
  const months = []
  const current = new Date(`${day.slice(0, 7)}-01T00:00:00.000Z`)

  current.setUTCMonth(current.getUTCMonth() - 1)

  while (current.toISOString().slice(0, 7) >= first) {
    months.push(current.toISOString().slice(0, 7))
    current.setUTCMonth(current.getUTCMonth() - 1)
  }

  return months
}

async function chaosFile(month, regulation, getText) {
  const listing = await getText(`${STATS_URL}/${month}/chaos/`)
  const format = new RegExp(`gen9championsvgc\\d{4}reg${regulation.replace("-", "").toLowerCase()}bo3-0\\.json`, "g")

  return listing?.match(format)?.sort().at(-1) ?? null
}

export function showdownPokemon(data, normalize) {
  const pokemon = {}

  Object.entries(data).forEach(([species, { Spreads }]) => {
    const { form } = normalize({ species })

    if (!form) return

    const spreads = Object.entries(Spreads).map(([spread, count]) => {
      const [nature, values] = spread.split(":")
      const sps = values.split("/").map(Number)

      return { nature, sps: Object.fromEntries(STAT_ORDER.map((stat, index) => [stat, sps[index]])), count }
    })

    pokemon[form] = [...(pokemon[form] ?? []), ...spreads].sort((first, second) => second.count - first.count)
  })

  return pokemon
}
