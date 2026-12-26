const SPECIES_ALIASES = {
  aegislash: "aegislashshield",
  floette: "floetteeternal"
}

const MEGA_SUFFIX = /-Mega(-[XYZ])?$/

export function toId(text) {
  return `${text ?? ""}`
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
}

export function createNormalizer(gameData) {
  const unknown = { pokemon: {}, item: {}, move: {}, ability: {}, nature: {} }

  function known(kind, table, value) {
    const id = toId(value)

    if (!id || id === "x") return null
    if (table[id]) return table[id].name ?? table[id]

    unknown[kind][value] = (unknown[kind][value] ?? 0) + 1

    return null
  }

  function normalize({ species, item, ability, nature, moves, sps }) {
    const base = known("pokemon", gameData.pokemon, baseSpecies(species, gameData))
    const itemName = known("item", gameData.items, item)
    const mega = gameData.megaForms[`${toId(base)}|${toId(itemName)}`] ?? (itemName ? null : namedMega(species, base, gameData))

    return {
      base,
      form: mega ?? base,
      item: itemName,
      ability: known("ability", gameData.abilities, ability),
      nature: known("nature", gameData.natures, nature),
      moves: [...new Set((moves ?? []).map(move => known("move", gameData.moves, move)).filter(Boolean))],
      sps: sps ?? null
    }
  }

  return { normalize, unknown }
}

function namedMega(species, base, gameData) {
  const [suffix] = species.match(MEGA_SUFFIX) ?? []

  if (!suffix) return null

  return (gameData.megaBases[toId(species)] ? gameData.pokemon[toId(species)] : gameData.pokemon[toId(`${base}${suffix}`)])?.name
}

export function baseSpecies(species, gameData) {
  const megaBase = gameData.megaBases[toId(species)]
  const id = toId(megaBase ?? species.replace(MEGA_SUFFIX, ""))

  return gameData.cosmeticForms[id] ?? SPECIES_ALIASES[id] ?? id
}
