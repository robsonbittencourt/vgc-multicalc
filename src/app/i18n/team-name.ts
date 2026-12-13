import { Language } from "@data/i18n/localized-names"
import { uiText } from "@app/i18n/ui-text"

const DEFAULT_TEAM_NAME = /^Team (\d+)$/
const DEFAULT_PASTE_NAME = "Pokémon team"

export function localizedTeamName(name: string, language: Language): string {
  if (name === DEFAULT_PASTE_NAME) return uiText("Pokémon team", language)

  const number = name.match(DEFAULT_TEAM_NAME)?.[1]

  return number ? uiText("Team {number}", language, { number }) : name
}
