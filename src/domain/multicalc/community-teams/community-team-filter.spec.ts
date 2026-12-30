import { CommunityTeamSummary } from "@data/community-teams/community-team-data"
import { CommunityTeamFilter, communityTeamEvents, communityTeamPokemon, filterCommunityTeams, heldMega, isSubmittedTeam, matchesSearch, mostUsedTeams, placementRank, recentCommunityTeamEvents, sortCommunityTeams } from "@multicalc/community-teams"

function submitted(id: string, overrides: Partial<CommunityTeamSummary> = {}): CommunityTeamSummary {
  return {
    id,
    description: `${id} Team`,
    player: "Community Player",
    regulation: "M-C",
    date: "2026-10-12T10:00:00.000Z",
    pasteId: id,
    hasSps: false,
    members: [{ name: "Pelipper" }],
    ...overrides
  }
}

function team(id: string, overrides: Partial<CommunityTeamSummary> = {}): CommunityTeamSummary {
  return {
    id,
    description: `${id} Team`,
    player: "Someone",
    handle: "someone",
    regulation: "M-C",
    date: "2026-10-04",
    pasteId: "paste",
    hasSps: true,
    members: [{ name: "Incineroar" }],
    origin: "vgcpastes",
    ...overrides
  }
}

const NO_FILTER: CommunityTeamFilter = { team: "", creator: "", origin: "all", placement: "all", withReplicaCode: false, withSps: false, pokemon: [] }

const TEAMS = [
  team("MC558", {
    description: "Juanfi's Recife Regional 2027 Champion Team",
    player: "Juan Fiallos",
    handle: "Juanfi_VGC",
    event: "Recife Regional 2027",
    placement: "Champion",
    replicaCode: "A4RBRNN9YE",
    members: [{ name: "Charizard-Mega-Y" }, { name: "Incineroar" }, { name: "Garchomp" }]
  }),
  team("MC557", {
    description: "Héctor's Baltimore Regional 2027 Top 8 Team",
    player: "Héctor Pérez",
    handle: "hectorvgc",
    event: "Baltimore Regional 2027",
    placement: "7th",
    replicaCode: "MFAK51W5U1",
    hasSps: false,
    members: [{ name: "Sneasler" }, { name: "Incineroar" }]
  }),
  team("MC556", {
    description: "Lia's Baltimore Regional 2027 Top 32 Team",
    player: "Lia Santos",
    handle: "liasantos",
    event: "Baltimore Regional 2027",
    placement: "Top 32 (Seniors)",
    members: [{ name: "Garchomp" }, { name: "Sneasler" }]
  }),
  team("MC555", { description: "Bo's Ladder Team", player: "Bo", handle: "bo_ladder", placement: "Peak 1st", members: [{ name: "Garchomp" }] }),
  submitted("CommRain01", { player: "Rain Fan", event: "  baltimore   REGIONAL 2027 ", members: [{ name: "Pelipper" }, { name: "Garchomp" }] })
]

function ids(filter: Partial<CommunityTeamFilter>): string[] {
  return filterCommunityTeams(TEAMS, { ...NO_FILTER, ...filter }).map(t => t.id)
}

describe("filterCommunityTeams", () => {
  it("should keep every team without filters", () => {
    expect(ids({})).toEqual(["MC558", "MC557", "MC556", "MC555", "CommRain01"])
  })

  it("should find teams by the team name ignoring case and accents", () => {
    expect(ids({ team: "hector's BALTIMORE" })).toEqual(["MC557"])
  })

  it("should find teams by the start of any word in the name of the creator", () => {
    expect(ids({ creator: "perez" })).toEqual(["MC557"])
    expect(ids({ creator: "hector p" })).toEqual(["MC557"])
  })

  it("should not find teams by the middle of a word in the name of the creator", () => {
    expect(ids({ creator: "erez" })).toEqual([])
  })

  it("should find teams by a word after a separator in the Twitter handle", () => {
    expect(ids({ creator: "vgc" })).toEqual(["MC558"])
    expect(ids({ creator: "ladder" })).toEqual(["MC555"])
  })

  it("should find teams by the Twitter handle of the creator with or without the at sign", () => {
    expect(ids({ creator: "@juanfi" })).toEqual(["MC558"])
    expect(ids({ creator: "liasan" })).toEqual(["MC556"])
  })

  it("should keep only the teams of the chosen event, ignoring case and extra spaces", () => {
    expect(ids({ event: "Baltimore Regional 2027" })).toEqual(["MC557", "MC556", "CommRain01"])
  })

  it("should keep only the teams of the chosen origin", () => {
    expect(ids({ origin: "vgcpastes" })).toEqual(["MC558", "MC557", "MC556", "MC555"])
    expect(ids({ origin: "community" })).toEqual(["CommRain01"])
    expect(filterCommunityTeams([...TEAMS, team("Limit00001", { origin: "limitless" })], { ...NO_FILTER, origin: "limitless" }).map(({ id }) => id)).toEqual(["Limit00001"])
  })

  it("should find a submitted team without a Twitter handle by the name of the creator", () => {
    expect(ids({ creator: "rain" })).toEqual(["CommRain01"])
  })

  it("should keep only the top 8 placements", () => {
    expect(ids({ placement: "top8" })).toEqual(["MC558", "MC557"])
  })

  it("should keep only the champions as winners", () => {
    expect(ids({ placement: "winners" })).toEqual(["MC558"])
  })

  it("should keep only the teams with a replica code", () => {
    expect(ids({ withReplicaCode: true })).toEqual(["MC558", "MC557"])
  })

  it("should keep only the teams with Stat Points", () => {
    expect(ids({ withSps: true })).toEqual(["MC558", "MC556", "MC555"])
  })

  it("should keep only the teams with every chosen Pokémon", () => {
    expect(ids({ pokemon: ["Garchomp"] })).toEqual(["MC558", "MC556", "MC555", "CommRain01"])
    expect(ids({ pokemon: ["Garchomp", "Sneasler"] })).toEqual(["MC556"])
  })

  it("should find the Mega Evolutions of a Pokémon by its base form", () => {
    expect(ids({ pokemon: ["Charizard"] })).toEqual(["MC558"])
    expect(ids({ pokemon: ["Charizard-Mega-Y"] })).toEqual(["MC558"])
  })

  it("should find a Mega Evolution by the Mega Stone held by the base form", () => {
    const teams = [
      team("StoneY", { members: [{ name: "Raichu", item: "Raichunite Y" }] }),
      team("StoneX", { members: [{ name: "Raichu", item: "Raichunite X" }] }),
      team("NamedY", { members: [{ name: "Raichu-Mega-Y", item: "Raichunite Y" }] }),
      team("Berry", { members: [{ name: "Raichu", item: "Sitrus Berry" }] }),
      team("NoItem", { members: [{ name: "Raichu" }] }),
      team("Floette", { members: [{ name: "Floette-Eternal", item: "Floettite" }] }),
      team("OtherStone", { members: [{ name: "Latias", item: "Latiosite" }] })
    ]
    const idsWith = (pokemon: string) => filterCommunityTeams(teams, { ...NO_FILTER, pokemon: [pokemon] }).map(t => t.id)

    expect(idsWith("Raichu-Mega-Y")).toEqual(["StoneY", "NamedY"])
    expect(idsWith("Raichu-Mega-X")).toEqual(["StoneX"])
    expect(idsWith("Raichu")).toEqual(["StoneY", "StoneX", "NamedY", "Berry", "NoItem"])
    expect(idsWith("Floette-Mega")).toEqual(["Floette"])
    expect(idsWith("Latias-Mega")).toEqual([])
    expect(idsWith("Latios-Mega")).toEqual([])
  })

  it("should combine every filter", () => {
    expect(ids({ event: "Baltimore Regional 2027", placement: "top8", pokemon: ["Incineroar"], creator: "hector" })).toEqual(["MC557"])
  })
})

describe("placementRank", () => {
  it.each([
    ["Champion", 1],
    ["Runner Up", 2],
    ["3rd", 3],
    ["21st", 21],
    ["52nd", 52],
    ["Top 8", 8],
    ["Top 32 (Seniors)", 32],
    ["Champion (Seniors)", 1]
  ])("should read %s as rank %i", (placement, rank) => {
    expect(placementRank(placement)).toBe(rank)
  })

  it.each([["Peak 4th"], ["Top Cut"], [undefined]])("should not rank %s", placement => {
    expect(placementRank(placement)).toBeUndefined()
  })
})

describe("communityTeamEvents", () => {
  it("should list each event once in the order the teams have them, joining spellings that differ only in case and spaces", () => {
    expect(communityTeamEvents([...TEAMS, submitted("CommSun01", { event: " Sun Cup " })])).toEqual(["Recife Regional 2027", "Baltimore Regional 2027", "Sun Cup"])
  })
})

describe("recentCommunityTeamEvents", () => {
  it("should list each event once with its divisions joined, keeping the name of the first listed team, up to the limit", () => {
    const nice = submitted("CommNice01", { event: "Nice Regional 2027" })
    const niceSeniors = submitted("CommNiceS1", { event: "Nice Regional 2027 (Seniors)" })
    const louisvilleSeniors = submitted("CommLouiS1", { event: "Louisville Regional 2027 (Seniors)" })
    const louisvilleJuniors = submitted("CommLouiJ1", { event: "Louisville Regional 2027 (Juniors)" })
    const noEvent = submitted("CommNoEvnt")
    const challenge = team("MC060", { event: " VR October Challenge #3 " })
    const baltimore = team("MC061", { event: "Baltimore Regional 2027" })

    expect(recentCommunityTeamEvents([nice, niceSeniors, louisvilleSeniors, louisvilleJuniors, noEvent, challenge, baltimore], 3)).toEqual(["Nice Regional 2027", "Louisville Regional 2027 (Seniors)", "VR October Challenge #3"])
  })
})

describe("sortCommunityTeams", () => {
  it("should list the teams of the major events before the other teams, whatever their source", () => {
    const local = team("MC010", { event: "Alpensee Tour #75", date: "2026-10-12" })
    const worlds = submitted("CommWorld1", { event: "2027 World Championships", date: "2026-08-01T10:00:00.000Z" })
    const international = team("MC011", { event: "North America International Championships 2027", date: "2026-06-01" })
    const globalChallenge = team("MC012", { event: "2027 Global Challenge I", date: "2026-05-01" })
    const regionalChallenge = team("MC013", { event: "Baltimore Regional Challenge", date: "2026-04-01" })
    const noEvent = team("MC014", { date: "2026-10-12" })

    expect(sortCommunityTeams([local, international, globalChallenge, regionalChallenge, noEvent, worlds]).map(t => t.id)).toEqual(["CommWorld1", "MC011", "MC012", "MC013", "MC010", "MC014"])
  })

  it("should list the International, Special and Premier Ball League abbreviations as major events", () => {
    const local = team("MC015", { event: "Alpensee Tour #76", date: "2026-11-28" })
    const laic = team("MC016", { event: "LAIC 2027", date: "2026-11-22" })
    const special = submitted("CommSpe001", { event: "Buenos Aires SPE 2027", date: "2026-11-15T10:00:00.000Z" })
    const league = team("MC017", { event: "Taiwan PBL 2027 (Seniors)", date: "2026-11-08" })

    expect(sortCommunityTeams([local, laic, league, special]).map(t => t.id)).toEqual(["MC016", "CommSpe001", "MC017", "MC015"])
  })

  it("should mix the sources of the same event by placement", () => {
    const vgcPastesChampion = team("MC020", { event: "Louisville Regional 2027", placement: "Champion", date: "2026-10-12" })
    const vgcPastesTwentyFourth = team("MC021", { event: "Louisville Regional 2027", placement: "24th", date: "2026-10-12" })
    const communityTwentyFirst = submitted("CommVR0021", { event: "Louisville Regional 2027", placement: "21st", date: "2026-10-13T10:00:00.000Z" })
    const olderEvent = team("MC022", { event: "2027 Global Challenge I", date: "2026-09-01" })

    expect(sortCommunityTeams([olderEvent, vgcPastesTwentyFourth, vgcPastesChampion, communityTwentyFirst]).map(t => t.id)).toEqual(["MC020", "CommVR0021", "MC021", "MC022"])
  })

  it("should list the VGCPastes team before the community team of the same event and placement", () => {
    const community = submitted("CommRain01", { event: "Louisville Regional 2027", placement: "Champion", date: "2026-10-13T10:00:00.000Z" })
    const vgcPastes = team("MC020", { event: "Louisville Regional 2027", placement: "Champion", date: "2026-10-12" })

    expect(sortCommunityTeams([vgcPastes, community]).map(t => t.id)).toEqual(["MC020", "CommRain01"])
  })

  it("should list the events from the newest, dated by the newest day when their days tie", () => {
    const recife = team("MC030", { event: "Recife Regional 2027", date: "2026-09-20" })
    const baltimoreFirst = team("MC031", { event: "Baltimore Regional 2027", placement: "Champion", date: "2026-09-10" })
    const baltimoreLast = team("MC032", { event: "Baltimore Regional 2027", placement: "Top 8", date: "2026-09-30" })

    expect(sortCommunityTeams([recife, baltimoreLast, baltimoreFirst]).map(t => t.id)).toEqual(["MC031", "MC032", "MC030"])
  })

  it("should date each event by the day most of its teams have, so a late team does not move it", () => {
    const frankfurtChampion = submitted("CommFrank1", { event: "Frankfurt Regional 2027", placement: "Champion", date: "2026-09-30T12:00:00.000Z" })
    const frankfurtSecond = submitted("CommFrank2", { event: "Frankfurt Regional 2027", placement: "2nd", date: "2026-09-30T12:00:00.000Z" })
    const frankfurtLate = submitted("CommFrank9", { event: "Frankfurt Regional 2027", placement: "9th", date: "2026-10-14T18:59:17.517Z" })
    const louisville = submitted("CommLouis1", { event: "Louisville Regional 2027", placement: "Champion", date: "2026-10-12T12:00:00.000Z" })

    expect(sortCommunityTeams([frankfurtLate, frankfurtSecond, louisville, frankfurtChampion]).map(t => t.id)).toEqual(["CommLouis1", "CommFrank1", "CommFrank2", "CommFrank9"])
  })

  it("should list the VR Challenges with the official events by date, the official event first on the same day", () => {
    const local = submitted("CommLocal1", { event: "Local Tour", date: "2026-10-19T10:00:00.000Z" })
    const louisville = team("MC050", { event: "Louisville Regional 2027", date: "2026-10-12" })
    const secondChallenge = team("MC051", { event: "VR October Challenge #2", date: "2026-10-11" })
    const thirdChallenge = submitted("CommVROct3", { event: "VR October Challenge #3", date: "2026-10-18T12:00:00.000Z" })
    const nice = submitted("CommNice01", { event: "Nice Regional 2027", date: "2026-10-18T12:00:00.000Z" })

    expect(sortCommunityTeams([secondChallenge, louisville, local, thirdChallenge, nice]).map(t => t.id)).toEqual(["CommNice01", "CommVROct3", "MC050", "MC051", "CommLocal1"])
  })

  it("should keep each event together when two events share the newest date", () => {
    const recife = team("MC040", { event: "Recife Regional 2027", placement: "Champion" })
    const baltimoreTop8 = team("MC041", { event: "Baltimore Regional 2027", placement: "Top 8" })
    const baltimoreChampion = team("MC042", { event: "Baltimore Regional 2027", placement: "Champion" })

    expect(sortCommunityTeams([recife, baltimoreTop8, baltimoreChampion]).map(t => t.id)).toEqual(["MC042", "MC041", "MC040"])
  })

  it("should list Masters, then Seniors, then Juniors within an event, each by placement", () => {
    const junior = submitted("CommJunior", { event: "Louisville Regional 2027 (Juniors)", placement: "Champion" })
    const seniorTop4 = submitted("CommSenio4", { event: "Louisville Regional 2027 (Seniors)", placement: "Top 4" })
    const seniorChampion = submitted("CommSenio1", { event: "Louisville Regional 2027", placement: "Champion (Seniors)" })
    const mastersTop8 = submitted("CommMaste8", { event: "Louisville Regional 2027", placement: "Top 8" })
    const mastersSecond = submitted("CommMaste2", { event: "louisville regional 2027", placement: "2nd" })
    const unplaced = submitted("CommNoRank", { event: "Louisville Regional 2027" })

    expect(sortCommunityTeams([junior, seniorTop4, unplaced, seniorChampion, mastersTop8, mastersSecond]).map(t => t.id)).toEqual(["CommMaste2", "CommMaste8", "CommNoRank", "CommSenio1", "CommSenio4", "CommJunior"])
  })

  it("should list the teams of the same placement from the newest", () => {
    const older = submitted("CommOld001", { event: "Local Tour", placement: "Top 4", date: "2026-10-10T10:00:00.000Z" })
    const newer = submitted("CommNew001", { event: "Local Tour", placement: "Top 4", date: "2026-10-10T12:00:00.000Z" })
    const submittedTeams = [older, newer]

    expect(sortCommunityTeams(submittedTeams).map(t => t.id)).toEqual(["CommNew001", "CommOld001"])
    expect(submittedTeams).toEqual([older, newer])
  })
})

describe("isSubmittedTeam", () => {
  it("should tell the submitted teams from the VGCPastes teams", () => {
    expect(isSubmittedTeam(submitted("CommRain01"))).toBe(true)
    expect(isSubmittedTeam(team("MC558"))).toBe(false)
  })
})

describe("communityTeamPokemon", () => {
  it("should list the Pokémon of the teams from the most used to the least used", () => {
    expect(communityTeamPokemon(TEAMS, heldMega)).toEqual(["Garchomp", "Incineroar", "Sneasler", "Charizard-Mega-Y", "Pelipper"])
  })

  it("should count a Pokémon once per team", () => {
    const teams = [team("A", { members: [{ name: "Sneasler" }, { name: "Sneasler" }] }), team("B", { members: [{ name: "Incineroar" }] }), team("C", { members: [{ name: "Incineroar" }] })]

    expect(communityTeamPokemon(teams, heldMega)).toEqual(["Incineroar", "Sneasler"])
  })

  it("should list the Mega Evolution of the Mega Stone held by the base form", () => {
    const teams = [
      team("A", { members: [{ name: "Blastoise", item: "Blastoisinite" }] }),
      team("B", { members: [{ name: "Garchomp", item: "Garchompite Z" }] }),
      team("C", { members: [{ name: "Garchomp", item: "Garchompite Z" }] }),
      team("D", { members: [{ name: "Garchomp", item: "Garchompite" }] }),
      team("E", { members: [{ name: "Latias", item: "Latiosite" }] })
    ]

    expect(communityTeamPokemon(teams, heldMega)).toEqual(["Garchomp", "Garchomp-Mega-Z", "Blastoise", "Blastoise-Mega", "Garchomp-Mega", "Latias"])
  })

  it("should count together the teams that name the Mega Evolution and the ones that hold its Mega Stone", () => {
    const teams = [
      team("A", { members: [{ name: "Raichu-Mega-Y", item: "Raichunite Y" }] }),
      team("B", { members: [{ name: "Raichu", item: "Raichunite Y" }] }),
      team("C", { members: [{ name: "Raichu", item: "Sitrus Berry" }] }),
      team("D", { members: [{ name: "Raichu", item: "Raichunite Y" }] }),
      team("E", { members: [{ name: "Raichu-Mega-Y", item: "Raichunite Y" }] })
    ]

    expect(communityTeamPokemon(teams, heldMega)).toEqual(["Raichu-Mega-Y", "Raichu"])
  })
})

describe("mostUsedTeams", () => {
  it("should keep the order of the uses, skip pastes without a team and removed teams, and stop at the limit", () => {
    const uses = [
      { pasteId: "CommRain01", uses: 9, team: submitted("CommRain01") },
      { pasteId: "goneTeam01", uses: 7 },
      { pasteId: "removed001", uses: 6, team: submitted("removed001") },
      { pasteId: "pasteMC557", uses: 5, team: team("MC557") },
      { pasteId: "pasteMC558", uses: 2, team: team("MC558") }
    ]

    expect(mostUsedTeams(uses, ["removed001"], 2).map(t => t.id)).toEqual(["CommRain01", "MC557"])
  })
})

describe("matchesSearch", () => {
  const juanfi = TEAMS[0]
  const rain = submitted("CommRain01", { description: "Rain Archaludon", player: "Rain Fan", event: "Louisville Regional 2027" })

  it("should find a team by any part of its name, creator, handle or event, ignoring case and accents", () => {
    expect(matchesSearch(juanfi, "regional 2027 champ")).toBe(true)
    expect(matchesSearch(juanfi, "fiallos")).toBe(true)
    expect(matchesSearch(juanfi, "fi_vg")).toBe(true)
    expect(matchesSearch(juanfi, "RECIFE")).toBe(true)
    expect(matchesSearch(TEAMS[1], "hector")).toBe(true)
    expect(matchesSearch(rain, "ouisville")).toBe(true)
    expect(matchesSearch(TEAMS[3], "ladder")).toBe(true)
  })

  it("should not find a team when no field has the text", () => {
    expect(matchesSearch(juanfi, "sneasler")).toBe(false)
    expect(matchesSearch(rain, "juanfi")).toBe(false)
  })
})
