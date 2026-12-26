import { addTo, sorted, total } from "./tally.mjs"

export function usageRanking(teams) {
  const weights = new Map()
  const uses = new Map()
  const sum = teams.reduce((all, { weight }) => all + weight, 0)

  teams.forEach(({ members, weight }) =>
    new Set(members.map(({ form }) => form)).forEach(form => {
      addTo(weights, form, weight)
      addTo(uses, form, 1)
    })
  )

  return sorted(weights).map(([name, weight]) => ({ name, percentage: (weight * 100) / sum, uses: uses.get(name) }))
}

export function pokemonTally(teams) {
  const tally = new Map()

  teams.forEach(({ members, weight }) =>
    members.forEach(member => {
      if (!tally.has(member.form)) tally.set(member.form, { base: member.base, uses: 0, weight: 0, items: new Map(), moves: new Map(), abilities: new Map(), natures: new Map(), members: [] })

      const pokemon = tally.get(member.form)

      pokemon.uses++
      pokemon.weight += weight
      pokemon.members.push({ ...member, weight })
      addTo(pokemon.items, member.item, weight)
      addTo(pokemon.abilities, member.ability, weight)
      addTo(pokemon.natures, member.nature, weight)
      member.moves.forEach(move => addTo(pokemon.moves, move, weight))
    })
  )

  return tally
}

export function commonNames(counts, coverage = 0.95) {
  const sum = total(counts)
  const names = []
  let covered = 0

  for (const [name, weight] of sorted(counts)) {
    if (covered / sum >= coverage) break

    names.push(name)
    covered += weight
  }

  return names
}
