import { CommunityTeamSets, CommunityTeamsRegulation, VgcPastesTeam } from "@data/community-teams/community-team-data"
import { COMMUNITY_TEAM_REGULATIONS } from "@data/community-teams/community-teams-index"
import { CURRENT_TEAM_REGULATION } from "@data/community-teams/current-team-regulation"

export class CommunityTeamsRepository {
  constructor(
    private readonly regulations: CommunityTeamsRegulation[] = COMMUNITY_TEAM_REGULATIONS,
    readonly currentRegulation: string = CURRENT_TEAM_REGULATION
  ) {}

  regulationIds(): string[] {
    const bundledIds = this.regulations.map(regulation => regulation.id)

    return bundledIds.includes(this.currentRegulation) ? bundledIds : [...bundledIds, this.currentRegulation]
  }

  teams(regulation: string): Promise<VgcPastesTeam[]> {
    if (regulation === this.currentRegulation && !this.regulations.some(bundled => bundled.id === regulation)) return Promise.resolve([])

    return this.regulation(regulation).teams()
  }

  private regulation(id: string): CommunityTeamsRegulation {
    const regulation = this.regulations.find(regulation => regulation.id === id)

    if (!regulation) throw new Error(`Unknown regulation: ${id}`)

    return regulation
  }

  async sets(regulation: string, teams: VgcPastesTeam[]): Promise<CommunityTeamSets> {
    const { setsBlocks } = this.regulation(regulation)
    const blocks = [...new Set(teams.map(team => team.setsBlock))]
    const loaded: CommunityTeamSets = Object.assign({}, ...(await Promise.all(blocks.map(block => setsBlocks[block]()))))

    return Object.fromEntries(teams.map(team => [team.id, loaded[team.id]]))
  }
}
