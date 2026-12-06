import { Language, localizedName } from "@data/i18n/localized-names"
import { uiText } from "@app/i18n/ui-text"

const SELECT_POKEMON_LABEL = "Select a Pokémon"

export function pokemonInputLabel(name: string, isSelecting: boolean, language: Language): string {
  if (isSelecting) return uiText(SELECT_POKEMON_LABEL, language)

  return localizedName("pokemon", name, language)
}
