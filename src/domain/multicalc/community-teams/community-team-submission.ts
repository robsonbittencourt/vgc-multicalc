import { CommunityTeamSpecies, SubmittedTeam } from "@data/community-teams/community-team-data"

export type CommunityTeamSubmissionFields = {
  name: string
  player: string
  handle: string
  event: string
  replicaCode: string
  placement: string
}

const MIN_NAME_LENGTH = 3
const MAX_NAME_LENGTH = 100
const MIN_PLAYER_LENGTH = 2
const MAX_PLAYER_LENGTH = 40
const MAX_EVENT_LENGTH = 60
const HANDLE_PATTERN = /^[A-Za-z0-9_]{1,15}$/
const REPLICA_CODE_PATTERN = /^[A-Z0-9]{10}$/
const PLACEMENT_PATTERN = /^(champion|runner up|(top )?\d{1,4}(st|nd|rd|th)?)( \([a-z ]{1,20}\))?$/i

export const PLACEMENT_SUGGESTIONS = ["Champion", "2nd", "Top 4", "Top 8", "Top 16", "Top 32", "Top 64"]
const LINK_PATTERN = /https?:\/\/|www\.|\b[a-z0-9-]+\.[a-z]{2,}\b/i
const LETTER_PATTERN = /\p{L}/u

export type SubmittedTeamDraft = {
  pasteId: string
  regulation: string
  date: string
  name: string
  player: string
  handle?: string
  event?: string
  replicaCode?: string
  placement?: string
  showdown: string
  members: CommunityTeamSpecies[]
}

export function normalizeHandle(handle: string): string {
  return handle.trim().replace(/^@/, "")
}

export function normalizeReplicaCode(replicaCode: string): string {
  return replicaCode.replace(/\s/g, "").toUpperCase()
}

export function isReplicaCode(replicaCode: string): boolean {
  return REPLICA_CODE_PATTERN.test(replicaCode)
}

export type TeamTextTranslate = (text: string, params?: Record<string, string | number>) => string

export const ENGLISH_TEAM_TEXT: TeamTextTranslate = (text, params = {}) => text.replace(/\{(\w+)\}/g, (_, key: string) => String(params[key]))

export function submissionError(fields: CommunityTeamSubmissionFields, translate: TeamTextTranslate = ENGLISH_TEAM_TEXT): string | undefined {
  const handle = normalizeHandle(fields.handle)
  const replicaCode = normalizeReplicaCode(fields.replicaCode)

  if (!fields.name.trim()) return translate("Add the team name.")
  if (fields.name.trim().length < MIN_NAME_LENGTH || !LETTER_PATTERN.test(fields.name)) return translate("The team name has at least {count} characters and a letter.", { count: MIN_NAME_LENGTH })
  if (fields.name.trim().length > MAX_NAME_LENGTH) return translate("The team name has more than {count} characters.", { count: MAX_NAME_LENGTH })
  if (!fields.player.trim()) return translate("Add the creator.")
  if (fields.player.trim().length < MIN_PLAYER_LENGTH) return translate("The creator has at least {count} characters.", { count: MIN_PLAYER_LENGTH })
  if (fields.player.trim().length > MAX_PLAYER_LENGTH) return translate("The creator has more than {count} characters.", { count: MAX_PLAYER_LENGTH })
  if (handle && !HANDLE_PATTERN.test(handle)) return translate("The Twitter handle has up to 15 letters, numbers or underscores.")
  if (fields.event.trim().length > MAX_EVENT_LENGTH) return translate("The event has more than {count} characters.", { count: MAX_EVENT_LENGTH })
  if (replicaCode && !isReplicaCode(replicaCode)) return translate("The replica code has 10 letters and numbers.")
  if (fields.placement.trim() && !PLACEMENT_PATTERN.test(fields.placement.trim())) return translate("Use a placement like Champion, 2nd, Top 8 or 5th.")
  if ([fields.name, fields.player, fields.event].some(text => LINK_PATTERN.test(text))) return translate("Links are not allowed.")

  return undefined
}

export function submittedTeam(draft: SubmittedTeamDraft): SubmittedTeam {
  const team: SubmittedTeam = {
    id: draft.pasteId,
    pasteId: draft.pasteId,
    description: draft.name,
    player: draft.player,
    regulation: draft.regulation,
    date: draft.date,
    hasSps: /^\s*EVs:/im.test(draft.showdown),
    members: draft.members,
    source: "community"
  }

  if (draft.handle) team.handle = draft.handle
  if (draft.event) team.event = draft.event
  if (draft.replicaCode) team.replicaCode = draft.replicaCode
  if (draft.placement) team.placement = draft.placement

  return team
}
