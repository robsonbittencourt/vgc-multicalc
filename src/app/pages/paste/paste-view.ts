import { getItemData } from "@data/item-data"
import { getMoveData } from "@data/move-data"
import { StatIDExceptHP } from "@data/types"
import { natureEffect, Pokemon } from "@multicalc/model"
import { PasteCard, PasteForm, PasteSpreadPoints } from "@shared/paste-card/paste-card"
import { Stats } from "@multicalc/types"
import { spToEv } from "@multicalc/utils"
import { unknownPokemonList } from "@store/paste/paste-from-text"
import { baseForm, megaForm, SharedTeam } from "@store/paste/shared-team"
import { InvalidNamesError, invalidNamesText } from "@store/user-data/import-name-validation"
import { ENGLISH, Translate } from "@app/i18n/ui-text"
import { parsePokepasteText, UnknownPokemonError } from "@store/user-data/pokepaste-import"

const MAX_TEAM_MEMBERS = 6
const STATS: [keyof Stats, string][] = [
  ["hp", "HP"],
  ["atk", "Atk"],
  ["def", "Def"],
  ["spa", "SpA"],
  ["spd", "SpD"],
  ["spe", "Spe"]
]

export function buildPasteCards(pokemon: Pokemon[], useSpsMode: boolean, withTera: boolean[]): PasteCard[] {
  return pokemon.map(baseForm).map((p, index) => {
    const mega = megaForm(p)

    return {
      ...pasteForm(p),
      ...(mega ? { mega: pasteForm(mega) } : {}),
      item: p.item,
      itemSprite: getItemData(p.item)?.sprite,
      nature: p.nature,
      natureBoost: natureStat(p.nature, "+"),
      natureDrop: natureStat(p.nature, "-"),
      ...(withTera[index] ? { teraType: p.teraType } : {}),
      moves: p.moveSet.moves.filter(move => move.name !== "").map(move => ({ name: move.name, type: getMoveData(move.name)?.type.toLowerCase() })),
      spread: spread(p.sps, useSpsMode)
    }
  })
}

function pasteForm(pokemon: Pokemon): PasteForm {
  return {
    name: pokemon.name,
    ability: pokemon.ability.name,
    type1: pokemon.type1,
    type2: pokemon.type2
  }
}

function natureStat(nature: string, effect: "+" | "-"): string | undefined {
  return STATS.find(([stat]) => stat !== "hp" && natureEffect(nature, stat as StatIDExceptHP) === effect)?.[1]
}

function spread(sps: Stats, useSpsMode: boolean): PasteSpreadPoints[] {
  return STATS.filter(([stat]) => sps[stat] > 0).map(([stat, label]) => ({ points: useSpsMode ? sps[stat] : spToEv(sps[stat]), stat: label }))
}

export async function sharedTeamPokemon(team: SharedTeam, defaultItems = true): Promise<Pokemon[]> {
  const { pokemon } = await parsePokepasteText(team.showdown, team.useSpsMode, defaultItems)

  if (pokemon.length === 0 || pokemon.length > MAX_TEAM_MEMBERS) throw new Error(`A paste team has 1 to ${MAX_TEAM_MEMBERS} Pokémon`)

  return pokemon
}

export function unreadablePasteMessage(error: unknown, translate: Translate = ENGLISH): string {
  if (error instanceof UnknownPokemonError) return translate("This paste has Pokémon that the calc does not know. {names}.", { names: unknownPokemonList(error, translate) })
  if (error instanceof InvalidNamesError) return translate("This paste has names that the calc does not know. {names}.", { names: invalidNamesText(error.invalid, translate) })

  return translate("The calc could not read this paste.")
}

export function unlockErrorMessage(wrongPassword: boolean, translate: Translate, retryAfter?: number): string {
  const wrong = wrongPassword ? translate("Wrong password.") : ""

  if (!retryAfter) return wrong

  const minutes = Math.ceil(retryAfter / 60)
  const wait = minutes === 1 ? translate("Too many attempts. Try again in 1 minute.") : translate("Too many attempts. Try again in {minutes} minutes.", { minutes })

  return wrong ? `${wrong} ${wait}` : wait
}
