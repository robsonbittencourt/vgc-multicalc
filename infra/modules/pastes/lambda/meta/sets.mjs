import { toId } from "./names.mjs"
import { addTo, sorted } from "./tally.mjs"
import { commonNames } from "./usage.mjs"

export const MIN_USES = 10
const MIN_REPEATED_SPREAD = 3
const MAX_LOWERED_STAT = 4
const MIN_RAISED_SPEED = 10

export function defaultSet({ form, pokemon, samples, ladder, showdown, gameData }) {
  if (!pokemon || pokemon.uses < MIN_USES) return null

  const current = gameData.current.sets[form]
  const items = commonNames(pokemon.items)
  const complete = pokemon.members.filter(({ item, moves }) => item === items[0] && moves.length === 4)
  const combination = mostUsed(complete, ({ moves }) => [...moves].sort().join("|"))

  if (!combination) return null

  const withCombination = complete.filter(({ moves }) => [...moves].sort().join("|") === combination.name)
  const nature = mostUsed(withCombination, member => member.nature)?.name ?? current.nature
  const spread = defaultSpread({ nature, samples, ladder, showdown, current, gameData })

  return {
    set: {
      ability: form === pokemon.base ? (sorted(pokemon.abilities)[0]?.[0] ?? current.ability) : gameData.pokemon[toId(form)].abilities[0],
      nature: spread.nature,
      teraType: current.teraType,
      sps: spread.sps,
      moves: combination.name.split("|").sort((first, second) => gameData.moves[toId(second)].power - gameData.moves[toId(first)].power),
      items
    },
    evidence: { uses: pokemon.uses, combinationShare: (combination.weight * 100) / complete.reduce((sum, { weight }) => sum + weight, 0), spreadSource: spread.source, spreadCount: spread.count }
  }
}

function mostUsed(members, valueOf) {
  const counts = new Map()

  members.forEach(member => addTo(counts, valueOf(member), member.weight))

  const [first] = sorted(counts)

  return first ? { name: first[0], weight: first[1] } : null
}

function defaultSpread({ nature, samples, ladder, showdown, current, gameData }) {
  const spreads = new Map()

  samples.filter(sample => sample.nature === nature).forEach(({ sps }) => addTo(spreads, JSON.stringify(sps), 1))

  const [repeated] = sorted(spreads)

  if (repeated?.[1] >= MIN_REPEATED_SPREAD) return { nature, sps: JSON.parse(repeated[0]), source: "teams", count: repeated[1] }

  const fromShowdown = showdown.find(spread => spread.nature === nature)

  if (fromShowdown) return { nature, sps: fromShowdown.sps, source: "showdown", count: fromShowdown.count }

  const { plus, minus } = gameData.natures[toId(nature)]
  const compatible = ladder?.spreads.find(({ sps }) => isCompatible(sps, plus, minus))

  if (compatible) return { nature, sps: compatible.sps, source: "ladder", count: compatible.percentage }
  if (repeated) return { nature, sps: JSON.parse(repeated[0]), source: "teams", count: repeated[1] }

  return { nature: current.nature, sps: current.sps, source: "current", count: 0 }
}

function isCompatible(sps, plus, minus) {
  if (minus && sps[minus] > MAX_LOWERED_STAT) return false
  if (plus && sps[plus] < (plus === "spe" ? MIN_RAISED_SPEED : 1)) return false

  return true
}

export function metaMovesAndItems(pokemon) {
  return { moves: commonNames(pokemon.moves), items: commonNames(pokemon.items) }
}
