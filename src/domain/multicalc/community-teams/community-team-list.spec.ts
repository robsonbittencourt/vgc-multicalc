import { CommunityTeamSummary } from "@data/community-teams/community-team-data"
import { heldMega, OPENING_TEAMS, packOpeningTeams, packTeams, sortCommunityTeams, teamsByWeek, unpackOpeningTeams, unpackTeams } from "@multicalc/community-teams"

function team(pasteId: string, overrides: Partial<CommunityTeamSummary> = {}): CommunityTeamSummary {
  return { id: pasteId, pasteId, description: "Rain", player: "Eric Rios", regulation: "M-D", date: "2026-12-12T12:00:00.000Z", hasSps: false, members: [{ name: "Pelipper", item: "Damp Rock" }, { name: "Archaludon" }], ...overrides }
}

function throughTheNetwork<T>(value: T): T {
  return JSON.parse(JSON.stringify(value))
}

describe("sortCommunityTeams", () => {
  it("should not treat a Limitless tournament as official because of its name", () => {
    const sorted = sortCommunityTeams([
      team("limitless1", { event: "Friday Regional Practice", origin: "limitless", date: "2026-12-24T00:00:00.000Z" }),
      team("official01", { event: "Recife Regional 2027", origin: "vgcpastes", date: "2026-12-05T00:00:00.000Z" })
    ])

    expect(sorted.map(({ id }) => id)).toEqual(["official01", "limitless1"])
  })

  it("should give the same order for any order of the list", () => {
    const teams = [team("b000000001", { event: "Local Cup" }), team("a000000001", { event: "Local Cup" }), team("c000000001", { event: "Local Cup" }), team("a000000001", { event: "Local Cup" })]

    expect(sortCommunityTeams(teams).map(({ id }) => id)).toEqual(["a000000001", "a000000001", "b000000001", "c000000001"])
    expect(sortCommunityTeams([...teams].reverse()).map(({ id }) => id)).toEqual(["a000000001", "a000000001", "b000000001", "c000000001"])
  })
})

describe("teamsByWeek", () => {
  it("should group the teams by week, newest first, in a fixed order", () => {
    const weeks = teamsByWeek([team("b000000001", { date: "2026-12-18T00:00:00.000Z" }), team("old0000001", { date: "2026-12-10T00:00:00.000Z" }), team("a000000001", { date: "2026-12-23T00:00:00.000Z" })])

    expect(weeks.map(week => week.map(({ id }) => id))).toEqual([["a000000001", "b000000001"], ["old0000001"]])
  })
})

describe("packTeams", () => {
  it("should give back every field of each team", () => {
    const teams = [
      team("full000001", { description: "Ana's Recife Regional 2027 Champion Team", player: "Ana", handle: "ana_vgc", event: "Recife Regional 2027", placement: "Champion", replicaCode: "A4RBRNN9YE", hasSps: true, origin: "vgcpastes" }),
      team("replica001", { replicaCode: "MFAK51W5U1" }),
      team("handle0001", { handle: "eric_rios" }),
      team("minimal001")
    ]

    expect(unpackTeams(throughTheNetwork(packTeams("M-D", teams)))).toEqual(teams)
  })

  it("should write once what the teams share", () => {
    const teams = [team("ana0000001", { description: "Ana's Local Cup Team", player: "Ana", event: "Local Cup", placement: "2nd" }), team("bia0000001", { description: "Bia's Local Cup Team", player: "Bia", event: "Local Cup", placement: "2nd" })]

    const packed = packTeams("M-D", teams)

    expect(packed.descriptions).toEqual(["{player}'s {event} Team"])
    expect(packed.events).toEqual(["Local Cup"])
    expect(packed.placements).toEqual(["2nd"])
    expect(packed.dates).toEqual(["2026-12-12T12:00:00.000Z"])
    expect(packed.members).toEqual([["Pelipper", "Damp Rock"], ["Archaludon"]])
  })

  it("should keep a description that has the marks used to shorten it", () => {
    const teams = [team("marks00001", { description: "The {player} {event} Team", event: "Local Cup" })]

    expect(unpackTeams(throughTheNetwork(packTeams("M-D", teams)))).toEqual(teams)
  })
})

describe("packOpeningTeams", () => {
  it("should carry the first teams with the total and the options of the whole list", () => {
    const teams = Array.from({ length: OPENING_TEAMS + 20 }, (_, index) => team(`paste${String(index).padStart(5, "0")}`))
    teams[OPENING_TEAMS + 5] = team("lastEvent1", { event: "Local Cup", members: [{ name: "Ditto" }], date: "2026-12-20T12:00:00.000Z" })

    const opening = unpackOpeningTeams(throughTheNetwork(packOpeningTeams("M-D", teams, heldMega)))

    expect(opening.total).toBe(OPENING_TEAMS + 20)
    expect(opening.teams).toEqual(teams.slice(0, OPENING_TEAMS))
    expect(opening.events).toEqual(["Local Cup"])
    expect(opening.recentEvents).toEqual(["Local Cup"])
    expect(opening.pokemon).toEqual(["Archaludon", "Pelipper", "Ditto"])
    expect(opening.recentTeams.map(({ id }) => id)).toEqual(["lastEvent1", "paste00000", "paste00001"])
  })

  it("should list as recent only the teams submitted by the community", () => {
    const opening = unpackOpeningTeams(packOpeningTeams("M-D", [team("vgcpastes1", { origin: "vgcpastes" }), team("community1")], heldMega))

    expect(opening.recentTeams.map(({ id }) => id)).toEqual(["community1"])
  })
})
