import { buildSharedTeam, declaredTera, MAX_NAME_LENGTH, SharedTeam, SharedTeamOptions } from "@store/paste/shared-team"
import { InvalidNamesError, invalidNamesText } from "@store/user-data/import-name-validation"
import { ENGLISH, Translate } from "@app/i18n/ui-text"
import { InvalidSpsError, parsePokepasteText, UnknownPokemonError } from "@store/user-data/pokepaste-import"

const MAX_TEAM_MEMBERS = 6
const LINK_PATTERN = /https?:\/\/|www\.|\b[a-z0-9-]+\.[a-z]{2,}\b/i

export type PasteTextOptions = Omit<SharedTeamOptions, "withTera"> & { defaultItems?: boolean }

export class InvalidPasteTextError extends Error {
  constructor(readonly describe: (translate: Translate) => string) {
    super(describe(ENGLISH))
    this.name = "InvalidPasteTextError"
  }
}

export async function buildSharedTeamFromText(name: string, text: string, options: PasteTextOptions): Promise<SharedTeam> {
  if (name.trim().length > MAX_NAME_LENGTH) throw new InvalidPasteTextError(t => t("The team name has more than {count} characters.", { count: MAX_NAME_LENGTH }))
  if (LINK_PATTERN.test(name)) throw new InvalidPasteTextError(t => t("The team name cannot have links."))

  const { defaultItems = true, ...teamOptions } = options
  const pokemon = await parsePokemon(text, teamOptions.useSpsMode, defaultItems)

  if (pokemon.length === 0) throw new InvalidPasteTextError(t => t("Add at least one Pokémon in the Showdown format."))
  if (pokemon.length > MAX_TEAM_MEMBERS) throw new InvalidPasteTextError(t => t("A paste has at most {count} Pokémon.", { count: MAX_TEAM_MEMBERS }))

  return buildSharedTeam(name, pokemon, { ...teamOptions, withTera: declaredTera(text) })
}

async function parsePokemon(text: string, useSpsMode: boolean, defaultItems: boolean) {
  try {
    const { pokemon } = await parsePokepasteText(text, useSpsMode, defaultItems)

    return pokemon
  } catch (error) {
    if (error instanceof InvalidSpsError) throw new InvalidPasteTextError(t => t("Invalid {points}. Check the spreads and the SP/EV option.", { points: t(useSpsMode ? "SPs" : "EVs") }))
    if (error instanceof UnknownPokemonError) throw new InvalidPasteTextError(t => t("{names}. Check the names.", { names: unknownPokemonList(error, t) }))
    if (error instanceof InvalidNamesError) throw new InvalidPasteTextError(t => t("{names}. Check the names.", { names: invalidNamesText(error.invalid, t) }))

    throw error
  }
}

export function unknownPokemonList(error: UnknownPokemonError, translate: Translate = ENGLISH): string {
  return translate("Unknown Pokémon: {names}", { names: error.species.map(species => species.trim() || translate("(no name)")).join(", ") })
}
