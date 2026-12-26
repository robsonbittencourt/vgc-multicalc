import { AVAILABLE_POKEMON } from "@configuration/available-pokemon"
import { getAbilityData } from "@data/ability-data"
import { Language, localizedName } from "@data/i18n/localized-names"
import { META_SIZE } from "@data/meta"
import { POKEMON_DATA } from "@data/pokemon-data"
import { PokemonDataCore } from "@data/types"
import { Pokemon } from "@multicalc/model"
import { PokemonType } from "@multicalc/types"

export interface PokemonDetail {
  name: string
  label: string
  types: PokemonType[]
  abilities: string[]
  hp: number
  atk: number
  def: number
  spa: number
  spd: number
  spe: number
  bst: number
  group: string
}

export interface PokemonTableGroup {
  group: string
  data: PokemonDetail[]
}

const GROUP_ORDER = ["Meta", "Low usage", "Regular"]

export function pokemonTableData(allowAllPokes: boolean, language: Language, topUsage: string[]): PokemonTableGroup[] {
  const availableIds = new Set<string>(AVAILABLE_POKEMON)

  const allPokemon = Object.entries(POKEMON_DATA)
    .filter(([id]) => allowAllPokes || availableIds.has(id))
    .map(([, p]) => toPokemonDetail(p, language, topUsage))

  const groupedData = groupByGroup(allPokemon)

  for (const groupName of Object.keys(groupedData)) {
    groupedData[groupName].sort((a, b) => compareByTopUsage(a, b, topUsage))
  }

  return GROUP_ORDER.map(groupName => ({ group: groupName, data: groupedData[groupName] })).filter(group => group.data !== undefined)
}

function toPokemonDetail(p: PokemonDataCore, language: Language, topUsage: string[]): PokemonDetail {
  const pokemon = new Pokemon(p.name)

  const abilities = p.abilities!.map(ability => localizedName("abilities", getAbilityData(ability)!.name, language))

  return {
    name: pokemon.name,
    label: localizedName("pokemon", pokemon.name, language),
    types: [pokemon.type1, pokemon.type2] as PokemonType[],
    abilities,
    hp: pokemon.baseHp,
    atk: pokemon.baseAtk,
    def: pokemon.baseDef,
    spa: pokemon.baseSpa,
    spd: pokemon.baseSpd,
    spe: pokemon.baseSpe,
    bst: pokemon.bst,
    group: usageGroup(pokemon.name, topUsage)
  }
}

function usageGroup(name: string, topUsage: string[]): string {
  const position = topUsage.indexOf(name)

  if (position === -1) return "Regular"

  return position < META_SIZE ? "Meta" : "Low usage"
}

function groupByGroup(pokemon: PokemonDetail[]): Record<string, PokemonDetail[]> {
  return pokemon.reduce(
    (acc, p) => {
      if (!acc[p.group]) {
        acc[p.group] = []
      }

      acc[p.group].push(p)

      return acc
    },
    {} as Record<string, PokemonDetail[]>
  )
}

function compareByTopUsage(a: PokemonDetail, b: PokemonDetail, topUsageOrder: string[]): number {
  const indexA = topUsageOrder.indexOf(a.name)
  const indexB = topUsageOrder.indexOf(b.name)

  if (indexA === -1 && indexB === -1) return a.name.localeCompare(b.name)

  return indexA - indexB
}
