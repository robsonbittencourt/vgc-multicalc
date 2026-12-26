import { toId } from "../meta/names.mjs"
import { decodeEntities } from "./text.mjs"

const ALIASES = { pokemon: { floetteeternalmega: "floettemega", tatsugiricurlymega: "tatsugirimega", aegislash: "aegislashshield", pyroarf: "pyroar" } }
const NO_ITEM = new Set(["", "noitem", "noiteminfo", "none"])
const TABLES = { pokemon: "pokemon", item: "items", ability: "abilities", move: "moves" }
const LABELS = { pokemon: "Pokémon", item: "item", ability: "ability", move: "golpe" }
const SHORT_NAME = 8

export class UnknownNameError extends Error {}

export function createCanonicalizer(gameData, onNote) {
  function canonical(kind, value, where) {
    const written = decodeEntities(value).trim()
    const id = toId(written)
    const table = gameData[TABLES[kind]]
    const known = table[ALIASES[kind]?.[id] ?? id]

    if (known) return known.name ?? known

    const similar = closest(id, Object.keys(table))

    if (similar) {
      const name = table[similar].name ?? table[similar]

      onNote(`${where}: "${written}" corrigido para "${name}"`)

      return name
    }

    if (kind === "item") {
      onNote(`${where}: item desconhecido "${written}", mantido como está`)

      return written
    }

    throw new UnknownNameError(`${LABELS[kind]} desconhecido "${written}"`)
  }

  function item(value, where) {
    return NO_ITEM.has(toId(value ?? "")) ? undefined : canonical("item", value, where)
  }

  function set(raw, where) {
    return {
      species: canonical("pokemon", raw.species, where),
      item: item(raw.item, where),
      ability: raw.ability ? canonical("ability", raw.ability, where) : undefined,
      nature: gameData.natures[toId(raw.nature)]?.name,
      sps: raw.sps,
      moves: raw.moves.filter(Boolean).map(move => canonical("move", move, where))
    }
  }

  return { pokemon: (value, where) => canonical("pokemon", value, where), item, set }
}

function closest(id, known) {
  const limit = id.length < SHORT_NAME ? 1 : 2
  const near = known.map(candidate => ({ candidate, distance: editDistance(id, candidate, limit) })).filter(({ distance }) => distance <= limit)
  const best = Math.min(...near.map(({ distance }) => distance))
  const matches = near.filter(({ distance }) => distance === best)

  return matches.length === 1 ? matches[0].candidate : null
}

function editDistance(first, second, limit) {
  if (Math.abs(first.length - second.length) > limit) return Infinity

  let previous = Array.from({ length: second.length + 1 }, (_, index) => index)

  for (let row = 1; row <= first.length; row++) {
    const current = [row]

    for (let column = 1; column <= second.length; column++) {
      current.push(Math.min(previous[column] + 1, current[column - 1] + 1, previous[column - 1] + (first[row - 1] === second[column - 1] ? 0 : 1)))
    }

    previous = current
  }

  return previous.at(-1)
}
