import { localizedTeamName } from "@app/i18n/team-name"
import { uiText } from "@app/i18n/ui-text"
import { Language } from "@data/i18n/localized-names"
import { Team } from "@multicalc/model"
import { KeyValuePair } from "@shared/input-autocomplete/input-autocomplete.component"
import { META_SOURCE, MY_LIST_SOURCE } from "@store/calc-store"

export function opponentSourceOptions(teams: Team[], language: Language): KeyValuePair[] {
  return [{ key: uiText("My List", language), value: MY_LIST_SOURCE }, { key: uiText("Meta", language), value: META_SOURCE }, ...teams.map(team => ({ key: localizedTeamName(team.name, language), value: team.id }))]
}
