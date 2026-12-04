import { unknownPokemonList } from "@store/paste/paste-from-text"
import { InvalidNamesError } from "@store/user-data/import-name-validation"
import { PasteNotFoundError, ProtectedPasteError } from "@store/user-data/poke-paste-parser.service"
import { InvalidSpsError, UnknownPokemonError } from "@store/user-data/pokepaste-import"

export const MAX_TEAM_LIST_MEMBERS = 6

export class InvalidTeamListError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "InvalidTeamListError"
  }
}

export function checkTeamListSize(memberCount: number) {
  if (memberCount === 0) throw new InvalidTeamListError("Add at least one Pokémon in the Showdown format.")
  if (memberCount > MAX_TEAM_LIST_MEMBERS) throw new InvalidTeamListError(`A team list has at most ${MAX_TEAM_LIST_MEMBERS} Pokémon.`)
}

export function teamListErrorMessage(error: unknown, useSpsMode: boolean): string {
  if (error instanceof InvalidTeamListError) return error.message
  if (error instanceof InvalidSpsError) return `Invalid ${useSpsMode ? "SPs" : "EVs"}. Check the spreads and the SP/EV option.`
  if (error instanceof UnknownPokemonError) return `${unknownPokemonList(error)}. Check the names.`
  if (error instanceof InvalidNamesError) return `${error.message}. Check the names.`
  if (error instanceof ProtectedPasteError) return "This paste has a password. Paste the Showdown text instead."
  if (error instanceof PasteNotFoundError) return "Paste not found. Check the link."

  return "Could not generate the team list. Check the text or the link and try again."
}
