import { Language, localizedName, NameKind } from "@data/i18n/localized-names"
import { getPokemonData } from "@data/pokemon-data"
import { getPokemonMoveset } from "@data/pokemon-moveset"
import { searchText } from "@shared/localize/search-text"

export type PokemonSearchKind = "Type" | "Move" | "Ability"

export type PokemonSearchFilter = { kind: PokemonSearchKind; value: string }

export type SearchOption = { kind: string; value: string; label: string }

export type PokemonSearchSuggestion = PokemonSearchFilter & { label: string }

const SEARCH_KINDS: PokemonSearchKind[] = ["Type", "Ability", "Move"]

const NAME_KINDS: Record<PokemonSearchKind, NameKind> = { Type: "types", Move: "moves", Ability: "abilities" }

export function matchesSearchFilters(pokemonName: string, filters: readonly PokemonSearchFilter[]): boolean {
  return filters.every(filter => searchValues(pokemonName, filter.kind).includes(filter.value))
}

function searchValues(pokemonName: string, kind: PokemonSearchKind): readonly string[] {
  if (kind === "Type") return getPokemonData(pokemonName)?.types ?? []
  if (kind === "Ability") return getPokemonData(pokemonName)?.abilities ?? []

  return learnset(pokemonName)
}

function learnset(pokemonName: string): readonly string[] {
  const own = getPokemonMoveset(pokemonName)?.learnset

  if (own?.length) return own

  return getPokemonMoveset(pokemonName.replace(/-Mega(-[XYZ])?$/, ""))?.learnset ?? []
}

export function searchFilterLabel(filter: PokemonSearchFilter, language: Language): string {
  return localizedName(NAME_KINDS[filter.kind], filter.value, language)
}

export function hasExactName(names: readonly string[], text: string): boolean {
  return names.some(name => normalizedName(name) === normalizedName(text))
}

function normalizedName(name: string): string {
  return searchText(name.trim()).replace(/\s+/g, "-")
}

export function searchOptions(pokemonNames: readonly string[], language: Language): PokemonSearchSuggestion[] {
  return SEARCH_KINDS.flatMap(kind => {
    const values = new Set(pokemonNames.flatMap(name => searchValues(name, kind)))

    return [...values].map(value => ({ kind, value, label: searchFilterLabel({ kind, value }, language) }))
  })
}

export function searchSuggestions<T extends SearchOption>(options: readonly T[], text: string, isPresent: (option: T) => boolean, limits: { total: number; perKind: number }): T[] {
  const query = searchText(text.trim())

  if (!query) return []

  const exactQuery = normalizedName(text)
  const quantities = new Map<string, number>()

  const position = (option: T) => {
    const names = [searchText(option.label), searchText(option.value)]

    if (!names.some(name => name.includes(query))) return undefined
    if (names.some(name => normalizedName(name) === exactQuery)) return 0

    return (isPresent(option) ? 1 : 3) + (names.some(name => name.startsWith(query)) ? 0 : 1)
  }

  return options
    .flatMap(option => {
      const optionPosition = position(option)

      return optionPosition === undefined ? [] : [{ option, position: optionPosition }]
    })
    .sort((a, b) => a.position - b.position)
    .map(entry => entry.option)
    .filter(({ kind }) => {
      quantities.set(kind, (quantities.get(kind) ?? 0) + 1)

      return quantities.get(kind)! <= limits.perKind
    })
    .slice(0, limits.total)
}
