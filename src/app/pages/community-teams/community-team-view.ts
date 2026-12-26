import { CommunityTeamSpecies, CommunityTeamSummary } from "@data/community-teams/community-team-data"
import { buildPasteCards, sharedTeamPokemon } from "@pages/paste/paste-view"
import { PasteCard } from "@shared/paste-card/paste-card"
import { Pokemon } from "@multicalc/model"
import { baseForm, declaredTera, SharedTeam } from "@store/paste/shared-team"
import { parseShowdownText, ShowdownSet } from "@store/user-data/showdown-text-parser"
import { uiText } from "@app/i18n/ui-text"
import { Language } from "@data/i18n/localized-names"
import { KeyValuePair } from "@shared/input-autocomplete/input-autocomplete.component"

export type CommunityTeamView = Omit<CommunityTeamSummary, "members"> & {
  cards: PasteCard[]
}

const NO_ITEM = "(none)"

export async function toCommunityTeamView(team: CommunityTeamSummary, paste: SharedTeam | null): Promise<CommunityTeamView> {
  return { ...withoutMembers(team), cards: paste ? await declaredCards(paste).catch(() => []) : [] }
}

function withoutMembers(team: CommunityTeamSummary): Omit<CommunityTeamSummary, "members"> {
  return Object.fromEntries(Object.entries(team).filter(([key]) => key !== "members")) as Omit<CommunityTeamSummary, "members">
}

async function declaredCards(paste: SharedTeam): Promise<PasteCard[]> {
  const sets = parseShowdownText(paste.showdown).pokemon
  const pokemon = await sharedTeamPokemon(paste, false)

  return buildPasteCards(pokemon, paste.useSpsMode, declaredTera(paste.showdown)).map((card, index) => declaredOnly(card, sets[index]))
}

function declaredOnly(card: PasteCard, set: ShowdownSet): PasteCard {
  return {
    ...card,
    ...(set.ability ? {} : { ability: undefined }),
    ...(set.nature ? {} : { nature: undefined, natureBoost: undefined, natureDrop: undefined })
  }
}

export async function pasteCalcPokemon(paste: SharedTeam): Promise<Pokemon[]> {
  return (await sharedTeamPokemon(paste, false)).map(baseForm)
}

export function teamSpecies(pokemon: Pokemon[]): CommunityTeamSpecies[] {
  return pokemon.map(member => (member.item === NO_ITEM ? { name: member.name } : { name: member.name, item: member.item }))
}

export function eventFilterOptions(events: string[], language: Language): KeyValuePair[] {
  return [{ key: uiText("All Events", language), value: "" }, ...events.map(event => ({ key: event, value: event }))]
}
