import { Language } from "@data/i18n/localized-names"

export type TeamTab = "moves" | "stats"
export type TeamTabs<T> = Record<TeamTab, T | null>

export interface TabImage {
  id: number
  preview: string
  others?: TabImage[]
  isOptional?: boolean
}

export interface TeamText {
  text: string
  stats: TabImage | null
}

export interface UnreadPokemon {
  position: number
  pokemon: string | null
  fields: string[]
}

export interface TeamImageReader {
  prepare: () => void
  findTabImages: (files: File[], isPost?: boolean) => Promise<TeamTabs<TabImage>>
  readTabImages: (tabs: TeamTabs<TabImage>, language: Language) => Promise<TeamText>
  close: () => void
}

export const PROBLEM_MESSAGES = {
  "no-team": "No team found in this image. Use a screenshot of the Moves & More tab.",
  "no-moves": "This is the Stats tab. Now add the Moves & More tab of the same team.",
  "no-stats": "No stats found in this image. Use a screenshot of the Stats tab.",
  "different-teams": "These images show different teams. Use the Moves & More and Stats tabs of the same team.",
  "too-small": "This image is too small to read. Use a larger screenshot.",
  covered: "Part of the team is covered. Use a screenshot with nothing over it.",
  unreadable: "This image is not sharp enough to read. Use a sharper or larger screenshot.",
  unavailable: "Image reading is not available in this version."
}

export type TeamImageProblem = keyof typeof PROBLEM_MESSAGES

export class TeamImageError extends Error {
  constructor(
    readonly reason: TeamImageProblem,
    readonly unread: UnreadPokemon[] = []
  ) {
    super(PROBLEM_MESSAGES[reason])
  }
}

export function addTabs<T>(current: TeamTabs<T>, found: TeamTabs<T>, isCurrentComplete: boolean): TeamTabs<T> {
  const startsNewTeam = isCurrentComplete && found.moves !== null

  return { moves: found.moves ?? current.moves, stats: found.stats ?? (startsNewTeam ? null : current.stats) }
}

export class WorkerTeamImageReader implements TeamImageReader {
  readonly prepare = (): void => undefined

  findTabImages(): Promise<TeamTabs<TabImage>> {
    return Promise.reject(new TeamImageError("unavailable"))
  }

  readTabImages(): Promise<TeamText> {
    return Promise.reject(new TeamImageError("unavailable"))
  }

  readonly close = (): void => undefined
}
