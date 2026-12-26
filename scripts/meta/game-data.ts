import { ABILITY_DETAILS } from "@data/ability-data"
import { CURRENT_TEAM_REGULATION } from "@data/community-teams/current-team-regulation"
import { isCosmeticForm } from "@data/cosmetic-forms"
import { EMBEDDED_META } from "@data/embedded-meta"
import { ITEM_DETAILS } from "@data/item-data"
import { MEGA_FORM_MAPPING, MEGA_STONE_TO_POKEMON_NAME, getMegaEvolutionName } from "@data/mega-stone-data"
import { MOVES } from "@data/move-data"
import { MOVESETS } from "@data/moveset-data"
import { NATURE_DETAILS } from "@data/nature-data"
import { POKEMON_DATA } from "@data/pokemon-data"
import { toId } from "../../infra/modules/pastes/lambda/meta/names.mjs"

export function loadGameData() {
  const names: Record<string, string> = Object.fromEntries(Object.values(POKEMON_DATA).map(({ name }) => [toId(name), name]))
  const megaForms: Record<string, string> = {}
  const megaBases: Record<string, string> = {}

  Object.entries(MEGA_STONE_TO_POKEMON_NAME).forEach(([stone, stonePokemon]) => {
    const letter = (ITEM_DETAILS as Record<string, { name: string }>)[stone]?.name.match(/ ([XYZ])$/)?.[1] ?? null

    Object.values(names)
      .filter(name => name === stonePokemon || MEGA_FORM_MAPPING[name]?.startsWith(`${stonePokemon}-`))
      .forEach(base => {
        const mega = names[toId(MEGA_FORM_MAPPING[base] ?? getMegaEvolutionName(base, letter))]

        if (!mega) return

        megaForms[`${toId(base)}|${stone}`] = mega
        megaBases[toId(mega)] = base
      })
  })

  return {
    regulation: CURRENT_TEAM_REGULATION,
    pokemon: Object.fromEntries(Object.values(POKEMON_DATA).map(({ name, baseStats, abilities }) => [toId(name), { name, baseSpeed: baseStats.spe, abilities }])),
    items: Object.fromEntries(Object.values(ITEM_DETAILS).map(({ name }) => [toId(name), name])),
    abilities: Object.fromEntries(Object.values(ABILITY_DETAILS).map(({ name }) => [toId(name), name])),
    moves: Object.fromEntries(Object.values(MOVES).map(({ name, category, basePower }: { name: string; category: string; basePower?: number }) => [toId(name), { name, category, power: basePower ?? 0 }])),
    natures: Object.fromEntries(Object.values(NATURE_DETAILS).map(({ name, plus, minus }) => [toId(name), { name, plus, minus }])),
    cosmeticForms: Object.fromEntries(
      Object.values(names)
        .filter(isCosmeticForm)
        .map(name => [toId(name), cosmeticBase(name, names)])
    ),
    megaForms,
    megaBases,
    current: { usage: EMBEDDED_META.usage, sets: MOVESETS }
  }
}

function cosmeticBase(name: string, names: Record<string, string>) {
  const base = names[toId(name.split("-")[0])]

  return toId(base ?? name)
}
