import { ENGLISH, Translate, uiText, UiTextParams } from "@app/i18n/ui-text"
import { InvalidNamesError, invalidNamesText } from "@store/user-data/import-name-validation"
import { unknownPokemonList } from "@store/paste/paste-from-text"
import { PasteNotFoundError, ProtectedPasteError } from "@store/user-data/poke-paste-parser.service"
import { InvalidSpsError, UnknownPokemonError } from "@store/user-data/pokepaste-import"

export const MAX_TEAM_LIST_MEMBERS = 6

export class InvalidTeamListError extends Error {
  constructor(
    readonly text: string,
    readonly params: UiTextParams = {}
  ) {
    super(uiText(text, "en", params))
    this.name = "InvalidTeamListError"
  }
}

export function checkTeamListSize(memberCount: number) {
  if (memberCount === 0) throw new InvalidTeamListError("Add at least one Pokémon in the Showdown format.")
  if (memberCount > MAX_TEAM_LIST_MEMBERS) throw new InvalidTeamListError("A team list has at most {count} Pokémon.", { count: MAX_TEAM_LIST_MEMBERS })
}

export function teamListErrorMessage(error: unknown, useSpsMode: boolean, translate: Translate = ENGLISH): string {
  if (error instanceof InvalidTeamListError) return translate(error.text, error.params)
  if (error instanceof InvalidSpsError) return translate("Invalid {points}. Check the spreads and the SP/EV option.", { points: translate(useSpsMode ? "SPs" : "EVs") })
  if (error instanceof UnknownPokemonError) return translate("{names}. Check the names.", { names: unknownPokemonList(error, translate) })
  if (error instanceof InvalidNamesError) return translate("{names}. Check the names.", { names: invalidNamesText(error.invalid, translate) })
  if (error instanceof ProtectedPasteError) return translate("This paste has a password. Paste the Showdown text instead.")
  if (error instanceof PasteNotFoundError) return translate("Paste not found. Check the link.")

  return translate("Could not generate the team list. Check the text or the link and try again.")
}
