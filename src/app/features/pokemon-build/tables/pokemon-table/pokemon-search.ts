import { Language, localizedName, NameKind } from "@data/i18n/localized-names"
import { getPokemonData } from "@data/pokemon-data"
import { getPokemonMoveset } from "@data/pokemon-moveset"
import { searchText } from "@shared/localize/search-text"

export type PokemonSearchKind = "Type" | "Move" | "Ability"

export type PokemonSearchFilter = { kind: PokemonSearchKind; value: string }

export type PokemonSearchSuggestion = PokemonSearchFilter & { label: string }

const SEARCH_KINDS: PokemonSearchKind[] = ["Type", "Ability", "Move"]

const NAME_KINDS: Record<PokemonSearchKind, NameKind> = { Type: "types", Move: "moves", Ability: "abilities" }

const MAX_SUGGESTIONS = 8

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

export function searchSuggestions(pokemonNames: readonly string[], text: string, filters: readonly PokemonSearchFilter[], language: Language): PokemonSearchSuggestion[] {
  const query = searchText(text.trim())

  if (!query) return []

  const exactQuery = normalizedName(text)

  const position = (suggestion: PokemonSearchSuggestion) => {
    const names = [searchText(suggestion.label), searchText(suggestion.value)]

    if (names.some(name => normalizedName(name) === exactQuery)) return 0
    if (names.some(name => name.startsWith(query))) return 1

    return names.some(name => name.includes(query)) ? 2 : 3
  }

  return SEARCH_KINDS.flatMap(kind => {
    const values = new Set(pokemonNames.flatMap(name => searchValues(name, kind)))

    return [...values].map(value => ({ kind, value, label: searchFilterLabel({ kind, value }, language) }))
  })
    .filter(suggestion => !filters.some(filter => filter.kind === suggestion.kind && filter.value === suggestion.value))
    .map(suggestion => ({ suggestion, position: position(suggestion) }))
    .filter(entry => entry.position < 3)
    .sort((a, b) => a.position - b.position)
    .slice(0, MAX_SUGGESTIONS)
    .map(entry => entry.suggestion)
}
