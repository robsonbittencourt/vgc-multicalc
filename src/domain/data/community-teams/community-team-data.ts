export type CommunityTeamSpecies = {
  name: string
  item?: string
}

export type CommunityTeamSummary = {
  id: string
  description: string
  player: string
  handle?: string
  regulation: string
  event?: string
  placement?: string
  date: string
  replicaCode?: string
  pasteId: string
  hasSps: boolean
  members: CommunityTeamSpecies[]
  origin?: "vgcpastes" | "limitless"
}
