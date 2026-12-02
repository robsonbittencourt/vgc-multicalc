import { CommunityTeamSet, CommunityTeamSets, CommunityTeamsRegulation, VgcPastesTeam } from "@data/community-teams/community-team-data"
import { COMMUNITY_TEAM_REGULATIONS } from "@data/community-teams/community-teams-index"
import { CommunityTeamsRepository } from "@multicalc/community-teams"

const INCINEROAR_SET: CommunityTeamSet = { ability: "Intimidate", nature: "Careful", moves: ["Fake Out", "Knock Off", "Parting Shot", "Protect"] }

function team(id: string, setsBlock: number): VgcPastesTeam {
  return { id, description: `${id} Team`, player: id, handle: id, regulation: "M-B", date: "2026-08-31", pasteId: "paste", hasSps: true, setsBlock, members: [{ name: "Incineroar" }] }
}

function fakeRegulation(currentRegulation = "M-B") {
  const teams = [team("A", 0), team("B", 0), team("C", 1), team("D", 2)]
  const blocks: CommunityTeamSets[] = [{ A: [INCINEROAR_SET], B: [INCINEROAR_SET] }, { C: [INCINEROAR_SET] }, { D: [INCINEROAR_SET] }]
  const setsBlocks = blocks.map(block => vi.fn(() => Promise.resolve(block)))
  const regulation: CommunityTeamsRegulation = { id: "M-B", teams: vi.fn(() => Promise.resolve(teams)), setsBlocks }

  return { teams, setsBlocks, repository: new CommunityTeamsRepository([regulation], currentRegulation) }
}

describe("CommunityTeamsRepository", () => {
  it("should read the bundled teams by default", async () => {
    const repository = new CommunityTeamsRepository()
    const [bundled] = COMMUNITY_TEAM_REGULATIONS

    const teams = await repository.teams(bundled.id)

    expect(repository.regulationIds()).toEqual([...COMMUNITY_TEAM_REGULATIONS.map(regulation => regulation.id), "M-D"])
    expect(repository.currentRegulation).toBe("M-D")
    expect(teams.length).toBeGreaterThan(0)
    expect(teams).toEqual(await bundled.teams())
  })

  it("should list the regulations it has teams for", () => {
    const { repository } = fakeRegulation()

    expect(repository.regulationIds()).toEqual(["M-B"])
  })

  it("should return every team of the regulation", async () => {
    const { repository } = fakeRegulation()

    const teams = await repository.teams("M-B")

    expect(teams.map(t => t.id)).toEqual(["A", "B", "C", "D"])
  })

  it("should list the current regulation after the bundled ones while it has no bundled teams", () => {
    const { repository } = fakeRegulation("M-D")

    expect(repository.regulationIds()).toEqual(["M-B", "M-D"])
  })

  it("should not repeat the current regulation when it has bundled teams", () => {
    const { repository } = fakeRegulation("M-B")

    expect(repository.regulationIds()).toEqual(["M-B"])
  })

  it("should return no bundled teams for the current regulation while it has none", async () => {
    const { repository } = fakeRegulation("M-D")

    expect(await repository.teams("M-D")).toEqual([])
  })

  it("should return the bundled teams of the current regulation once it has them", async () => {
    const { repository } = fakeRegulation("M-B")

    const teams = await repository.teams("M-B")

    expect(teams.map(t => t.id)).toEqual(["A", "B", "C", "D"])
  })

  it("should reject a regulation it has no teams for", () => {
    const { repository } = fakeRegulation()

    expect(() => repository.teams("M-A")).toThrowError("Unknown regulation: M-A")
  })

  describe("sets", () => {
    it("should load each sets block the teams need only once", async () => {
      const { teams, setsBlocks, repository } = fakeRegulation()

      const sets = await repository.sets("M-B", [teams[0], teams[1], teams[2]])

      expect(Object.keys(sets)).toEqual(["A", "B", "C"])
      expect(sets["C"]).toEqual([INCINEROAR_SET])
      expect(setsBlocks.map(block => block.mock.calls.length)).toEqual([1, 1, 0])
    })

    it("should return only the sets of the requested teams", async () => {
      const { teams, setsBlocks, repository } = fakeRegulation()

      const sets = await repository.sets("M-B", [teams[1]])

      expect(Object.keys(sets)).toEqual(["B"])
      expect(setsBlocks.map(block => block.mock.calls.length)).toEqual([1, 0, 0])
    })

    it("should load nothing when no teams are requested", async () => {
      const { setsBlocks, repository } = fakeRegulation()

      const sets = await repository.sets("M-B", [])

      expect(sets).toEqual({})
      expect(setsBlocks.map(block => block.mock.calls.length)).toEqual([0, 0, 0])
    })
  })
})
