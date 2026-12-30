import { CommunityTeamSpecies, CommunityTeamSummary } from "@data/community-teams/community-team-data"
import { eventKey, placementRank, searchable } from "@multicalc/community-teams/community-team-list"
import { getBaseName, getMegaFormName, isMega, isMegaStoneCompatible } from "@multicalc/model/mega-stone"

export type CommunityTeamPlacement = "all" | "top8" | "winners"

export type CommunityTeamOrigin = "all" | "vgcpastes" | "limitless" | "community"

export type CommunityTeamUse = {
  pasteId: string
  uses: number
  team?: CommunityTeamSummary
}

export type CommunityTeamFilter = {
  team: string
  creator: string
  origin: CommunityTeamOrigin
  event?: string
  placement: CommunityTeamPlacement
  withReplicaCode: boolean
  withSps: boolean
  pokemon: string[]
}

const TOP_PLACEMENT = 8
const WORD_SEPARATORS = [" ", "_", "-", "."]

export function filterCommunityTeams(teams: CommunityTeamSummary[], filter: CommunityTeamFilter): CommunityTeamSummary[] {
  const team = searchable(filter.team)
  const creator = searchable(filter.creator).replace(/^@/, "")

  return teams.filter(
    candidate =>
      searchable(candidate.description).includes(team) &&
      (startsAnyWord(candidate.player, creator) || startsAnyWord(candidate.handle ?? "", creator)) &&
      matchesOrigin(candidate, filter.origin) &&
      (!filter.event || eventKey(candidate.event ?? "") === eventKey(filter.event)) &&
      matchesPlacement(candidate.placement, filter.placement) &&
      (!filter.withReplicaCode || !!candidate.replicaCode) &&
      (!filter.withSps || candidate.hasSps) &&
      filter.pokemon.every(name => candidate.members.some(member => isPokemon(member, name)))
  )
}

export function matchesSearch(team: CommunityTeamSummary, query: string): boolean {
  const text = searchable(query)

  return [team.description, team.player, team.handle ?? "", team.event ?? ""].some(field => searchable(field).includes(text))
}

function matchesOrigin(team: CommunityTeamSummary, origin: CommunityTeamOrigin): boolean {
  return origin === "all" || (team.origin ?? "community") === origin
}

function isPokemon(member: CommunityTeamSpecies, name: string): boolean {
  return member.name === name || getBaseName(member.name) === name || (isMega(name) && heldMega(member) === name)
}

export function heldMega({ name, item }: CommunityTeamSpecies): string | undefined {
  if (!item || isMega(name) || !isMegaStoneCompatible(name, item)) return undefined

  return getMegaFormName(name, item)
}

function startsAnyWord(text: string, query: string): boolean {
  const words = searchable(text)

  return !query || words.startsWith(query) || WORD_SEPARATORS.some(separator => words.includes(`${separator}${query}`))
}

function matchesPlacement(placement: string | undefined, filter: CommunityTeamPlacement): boolean {
  if (filter === "all") return true

  const rank = placementRank(placement)

  if (rank === undefined) return false

  return filter === "winners" ? rank === 1 : rank <= TOP_PLACEMENT
}

export function mostUsedTeams(uses: CommunityTeamUse[], removedPasteIds: string[], limit: number): CommunityTeamSummary[] {
  return uses
    .filter(use => !removedPasteIds.includes(use.pasteId))
    .map(use => use.team)
    .filter((team): team is CommunityTeamSummary => !!team)
    .slice(0, limit)
}
