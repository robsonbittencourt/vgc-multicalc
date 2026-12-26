export const REGULATIONS = {
  "M-D": {
    start: "2026-12-02",
    exclusivePokemon: ["heatran", "regidrago", "regieleki", "latias", "latios", "terrakion", "cobalion", "virizion", "regice", "regirock", "registeel", "regigigas"]
  }
}

const MIN_EXCLUSIVE_SHARE = 0.2
const REGULATION_IN_NAME = /\bM-([A-Z])\b|\breg(?:ulation)?\.?\s*M-?([A-Z])\b/i

export function tournamentRegulation(name, teams, regulations = REGULATIONS) {
  const named = name.match(REGULATION_IN_NAME)

  if (named) return `M-${(named[1] ?? named[2]).toUpperCase()}`

  const match = Object.entries(regulations).find(([, { exclusivePokemon }]) => {
    const withExclusive = teams.filter(species => species.some(id => exclusivePokemon.includes(id)))

    return withExclusive.length / teams.length >= MIN_EXCLUSIVE_SHARE
  })

  return match?.[0] ?? null
}
