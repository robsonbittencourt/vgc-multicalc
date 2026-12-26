import { Ability } from "@multicalc/model/ability"
import { Field, FieldSide } from "@multicalc/model/field"
import { Move } from "@multicalc/model/move"
import { MoveSet } from "@multicalc/model/moveset"
import { Pokemon } from "@multicalc/model/pokemon"
import { Status } from "@multicalc/model/status"
import { Target } from "@multicalc/model/target"
import { Team } from "@multicalc/model/team"
import { TeamMember } from "@multicalc/model/team-member"
import { SpeedCalcMode } from "@multicalc/speed-calc/speed-calc-mode"
import { MOVESETS } from "@data/moveset-data"
import { SpeedCalcOptions } from "@multicalc/speed-calc/speed-calc-options"
import { SpeedCalc, SpeedTeamPokemon } from "@multicalc/speed-calc/speed-calc"
import { Regulation } from "@multicalc/types"
import { EMBEDDED_META } from "@data/embedded-meta"
import { applyMeta, currentMeta } from "@data/meta"
import { SpeedData } from "@data/speed-data"

const GARCHOMP_STATISTICS: SpeedData = {
  referenceDate: "2026-09",
  baseSpeed: 102,
  minSpeed: 122,
  maxSpeed: 154,
  minSpeedWithIvZero: 96,
  minSpeedWithNegativeNature: 109,
  maxSpeedWithNature: 169,
  choiceScarfPercentage: 14,
  choiceScarfIsMoreUsed: false,
  boosterEnergyPercentage: 0,
  boosterEnergyIsMoreUsed: false,
  statistics: [
    { type: "usage", speed: 154, percentile: 63, percentage: 36, speedSp: 32, nature: "Modest" },
    { type: "usage", speed: 169, percentile: 100, percentage: 34, speedSp: 32, nature: "Jolly" },
    { type: "scarf", speed: 253, percentile: 100, percentage: 14, speedSp: 32, nature: "" }
  ]
}

const TYRANITAR_MEGA_STATISTICS: SpeedData = {
  referenceDate: "2026-10",
  baseSpeed: 71,
  minSpeed: 91,
  maxSpeed: 123,
  minSpeedWithIvZero: 68,
  minSpeedWithNegativeNature: 81,
  maxSpeedWithNature: 135,
  choiceScarfPercentage: 0,
  choiceScarfIsMoreUsed: false,
  boosterEnergyPercentage: 0,
  boosterEnergyIsMoreUsed: false,
  statistics: [
    { type: "usage", speed: 91, percentile: 15, percentage: 13, speedSp: 0, nature: "Adamant" },
    { type: "usage", speed: 135, percentile: 100, percentage: 44, speedSp: 32, nature: "Jolly" }
  ]
}

const SNEASLER_STATISTICS: SpeedData = {
  referenceDate: "2026-10",
  baseSpeed: 120,
  minSpeed: 140,
  maxSpeed: 172,
  minSpeedWithIvZero: 112,
  minSpeedWithNegativeNature: 126,
  maxSpeedWithNature: 189,
  choiceScarfPercentage: 0,
  choiceScarfIsMoreUsed: false,
  boosterEnergyPercentage: 0,
  boosterEnergyIsMoreUsed: false,
  statistics: [
    { type: "usage", speed: 170, percentile: 32, percentage: 14, speedSp: 30, nature: "Adamant" },
    { type: "usage", speed: 172, percentile: 73, percentage: 40, speedSp: 32, nature: "Adamant" },
    { type: "usage", speed: 189, percentile: 100, percentage: 24, speedSp: 32, nature: "Jolly" }
  ]
}

const MIN = "Min"
const MAX = "Max"
const ACTUAL = "Actual"
const SPEED_TIE = "Speed Tie"
const YOUR_TEAM = "Yours"
const OPPONENT = "Opponent"

class StoreStub {
  private targetsState: Target[] = []
  private teamsState: Team[] = []

  updateTargets(targets: Target[]) {
    this.targetsState = targets
  }

  updateTeams(teams: Team[]) {
    this.teamsState = teams
  }

  targets(): Target[] {
    return this.targetsState
  }

  teams(): Team[] {
    return this.teamsState
  }

  team(): Team {
    return this.teamsState.find(t => t.active) ?? new Team("", true, "", [])
  }
}

function teamPokemonFrom(store: StoreStub, teamId = ""): SpeedTeamPokemon {
  const opponents = store
    .targets()
    .flatMap(t => [t.pokemon, t.secondPokemon])
    .filter((p): p is Pokemon => p != null)

  const selectedTeam = store.teams().find(t => t.id === teamId)
  const team = selectedTeam ? selectedTeam.teamMembers.map(m => m.pokemon) : []

  const myTeam = store.team().teamMembers.map(m => m.pokemon)

  return { opponents, team, myTeam }
}

describe("SpeedCalc", () => {
  let service: SpeedCalc
  let store: StoreStub

  beforeEach(() => {
    service = new SpeedCalc()
    store = new StoreStub()
  })

  describe("hasStatisticsForRegulation", () => {
    it("should report statistics for a regulation that has them", () => {
      expect(service.hasStatisticsForRegulation("MD")).toBe(true)
    })

    it("should report no statistics for a regulation absent from the dataset", () => {
      expect(service.hasStatisticsForRegulation("MA" as Regulation)).toBe(false)
    })
  })

  describe("hasUsageDataForRegulation", () => {
    it("should report usage data for a regulation that has them", () => {
      expect(service.hasUsageDataForRegulation("MD")).toBe(true)
    })

    it("should report no usage data for a regulation absent from the dataset", () => {
      expect(service.hasUsageDataForRegulation("MA" as Regulation)).toBe(false)
    })
  })

  describe("retrieveSpeedStatistics", () => {
    it("should return undefined for a regulation absent from the dataset", () => {
      expect(service.retrieveSpeedStatistics("Charizard", "MA" as Regulation)).toBeUndefined()
    })

    it("should return undefined for a Pokémon absent from a known regulation", () => {
      expect(service.retrieveSpeedStatistics("Missingno", "MD")).toBeUndefined()
    })
  })

  describe("Test order methods", () => {
    it("should return a list of Pokémon with at least more than two", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ regulation: "MD" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      expect(inRange.length).toBeGreaterThan(2)
    })

    it("should return only opponents when opponents filter is selected", () => {
      store.updateTargets([new Target(new Pokemon("Flutter Mane", { sps: { spe: 32 }, nature: "Timid" }))])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "opponents" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      const opponents = inRange.filter(s => s.description.includes(OPPONENT))
      expect(opponents.length).toBe(1)
      expect(opponents[0].pokemonName).toBe("Flutter Mane")
      expect(inRange.some(s => s.description.includes(MIN) || s.description.includes(MAX))).toBe(false)

      const actual = inRange.find(s => s.description.includes(ACTUAL))!
      expect(actual.description).toContain(YOUR_TEAM)
    })

    it("should apply Choice Scarf to opponents when Choice Scarf option was activated", () => {
      store.updateTargets([new Target(new Pokemon("Flutter Mane", { sps: { spe: 32 }, nature: "Timid", item: "Leftovers" }))])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const options = new SpeedCalcOptions({ filterType: "opponents", choiceScarfActive: true })

      const inRange = service.orderedPokemon(pokemon, field, 30, teamPokemonFrom(store), options)

      const opponent = inRange.find(s => s.description.includes(OPPONENT))!
      expect(opponent.value).toBe(307)
      expect(opponent.pokemon!.item).toBe("Choice Scarf")
      expect(opponent.description).toEqual([OPPONENT, "Scarf"])
    })

    it("should not apply Choice Scarf to a Mega opponent when Choice Scarf option was activated", () => {
      store.updateTargets([new Target(new Pokemon("Lopunny-Mega", { sps: { spe: 32 }, nature: "Timid", item: "Lopunnite" }))])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const options = new SpeedCalcOptions({ filterType: "opponents", choiceScarfActive: true })

      const inRange = service.orderedPokemon(pokemon, field, 30, teamPokemonFrom(store), options)

      const opponent = inRange.find(s => s.description.includes(OPPONENT))!
      expect(opponent.value).toBe(205)
      expect(opponent.pokemon!.item).toBe("Lopunnite")
      expect(opponent.description).toEqual([OPPONENT])
    })

    it("should not apply Choice Scarf to a Primal opponent when Choice Scarf option was activated", () => {
      store.updateTargets([new Target(new Pokemon("Kyogre-Primal", { sps: { spe: 32 }, nature: "Timid", item: "Blue Orb" }))])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const options = new SpeedCalcOptions({ filterType: "opponents", choiceScarfActive: true })

      const inRange = service.orderedPokemon(pokemon, field, 30, teamPokemonFrom(store), options)

      const opponent = inRange.find(s => s.description.includes(OPPONENT))!
      expect(opponent.value).toBe(156)
      expect(opponent.pokemon!.item).toBe("Blue Orb")
      expect(opponent.description).toEqual([OPPONENT])
    })

    it("should not apply Choice Scarf to a Mega on a regulation filter when Choice Scarf option was activated", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const options = new SpeedCalcOptions({ targetName: "Lopunny-Mega", regulation: "MD", choiceScarfActive: true })

      const inRange = service.orderedPokemon(pokemon, field, 30, teamPokemonFrom(store), options)

      const lopunny = inRange.filter(s => s.pokemonName == "Lopunny-Mega")
      expect(lopunny.map(s => s.value)).toEqual([155, 187, 205])
      expect(lopunny.some(s => s.pokemon!.item === "Choice Scarf")).toBe(false)
      expect(lopunny.some(s => s.description.includes("Scarf"))).toBe(false)
    })

    it("should show the Choice Scarf spread from the statistics on a regulation filter", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const options = new SpeedCalcOptions({ targetName: "Garchomp", regulation: "MD" })
      const serviceWithStatistics = new SpeedCalc(() => ({ ...currentMeta(), speed: { Garchomp: GARCHOMP_STATISTICS } }))

      const inRange = serviceWithStatistics.orderedPokemon(pokemon, field, 30, teamPokemonFrom(store), options)

      const garchomp = inRange.filter(s => s.pokemonName == "Garchomp")
      expect(garchomp.map(s => s.value)).toEqual([122, 154, 169, 253])
      expect(garchomp[3].description).toEqual(["14% Scarf"])
    })

    it("should apply Choice Scarf to every spread on a regulation filter when Choice Scarf option was activated", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const options = new SpeedCalcOptions({ targetName: "Garchomp", regulation: "MD", choiceScarfActive: true })
      const serviceWithStatistics = new SpeedCalc(() => ({ ...currentMeta(), speed: { Garchomp: GARCHOMP_STATISTICS } }))

      const inRange = serviceWithStatistics.orderedPokemon(pokemon, field, 30, teamPokemonFrom(store), options)

      const garchomp = inRange.filter(s => s.pokemonName == "Garchomp")
      expect(garchomp.map(s => s.value)).toEqual([183, 231, 253])
      expect(garchomp.every(s => s.description.includes("Scarf"))).toBe(true)
      expect(garchomp.flatMap(s => s.description).some(d => d.includes("% Scarf"))).toBe(false)
    })

    it("should mark my Pokemon as Yours on a regulation filter", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const options = new SpeedCalcOptions({ regulation: "MD" })

      const inRange = service.orderedPokemon(pokemon, field, 30, teamPokemonFrom(store), options)

      const actual = inRange.find(s => s.description.includes(ACTUAL))!

      expect(actual.pokemonName).toBe("Raging Bolt")
      expect(actual.description).toContain(YOUR_TEAM)
    })

    it("should keep my Pokemon marked as Yours when the whole team is hidden", () => {
      const rillaboom = new Pokemon("Rillaboom", { sps: { spe: 32 }, nature: "Jolly" })
      store.updateTeams([new Team("team-1", true, "My Team", [new TeamMember(rillaboom, true)])])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const options = new SpeedCalcOptions({ regulation: "MD", showMyTeam: false })

      const inRange = service.orderedPokemon(pokemon, field, 30, teamPokemonFrom(store), options)

      const actual = inRange.find(s => s.description.includes(ACTUAL))!

      expect(actual.description).toContain(YOUR_TEAM)
      expect(inRange.filter(s => s.pokemonName === "Rillaboom" && s.description.includes(YOUR_TEAM))).toEqual([])
    })

    it("should mark Speed Tie when two equal opponents have the same speed", () => {
      const flutterMane = new Pokemon("Flutter Mane", { sps: { spe: 32 }, nature: "Timid" })
      store.updateTargets([new Target(flutterMane), new Target(flutterMane.clone())])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "opponents" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      const opponents = inRange.filter(s => s.pokemonName === "Flutter Mane")
      expect(opponents.length).toBe(1)
      expect(opponents[0].description).toEqual([OPPONENT, SPEED_TIE])
    })

    it("should keep Your Team and Opponent descriptions when they speed tie", () => {
      const flutterMane = new Pokemon("Flutter Mane", { sps: { spe: 32 }, nature: "Timid" })
      store.updateTargets([new Target(flutterMane)])
      store.updateTeams([new Team("team-1", true, "My Team", [new TeamMember(flutterMane.clone(), true)])])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "opponents", showMyTeam: true })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      const flutter = inRange.filter(s => s.pokemonName === "Flutter Mane")
      expect(flutter.length).toBe(1)
      expect(flutter[0].description).toEqual([YOUR_TEAM, OPPONENT, SPEED_TIE])
    })

    it("should not apply opponent side modifiers to my team pokemon", () => {
      const rillaboom = new Pokemon("Rillaboom", { sps: { spe: 32 }, nature: "Jolly" })
      store.updateTeams([new Team("team-1", true, "My Team", [new TeamMember(rillaboom, true)])])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const withoutModifier = new SpeedCalcOptions({ filterType: "opponents", showMyTeam: true })
      const withModifier = new SpeedCalcOptions({ filterType: "opponents", showMyTeam: true, speedModifier: -1 })

      const baseline = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), withoutModifier).find(s => s.description.includes(YOUR_TEAM) && s.pokemonName === "Rillaboom")!
      const modified = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), withModifier).find(s => s.description.includes(YOUR_TEAM) && s.pokemonName === "Rillaboom")!

      expect(modified.value).toBe(baseline.value)
    })

    it("should apply attacker side field effects to my team pokemon", () => {
      const rillaboom = new Pokemon("Rillaboom", { sps: { spe: 32 }, nature: "Jolly" })
      store.updateTeams([new Team("team-1", true, "My Team", [new TeamMember(rillaboom, true)])])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "opponents", showMyTeam: true })

      const noTailwind = service.orderedPokemon(pokemon, new Field(), pokemonEachSide, teamPokemonFrom(store), options).find(s => s.description.includes(YOUR_TEAM) && s.pokemonName === "Rillaboom")!
      const tailwindField = new Field({ attackerSide: new FieldSide({ isTailwind: true }) })
      const withTailwind = service.orderedPokemon(pokemon, tailwindField, pokemonEachSide, teamPokemonFrom(store), options).find(s => s.description.includes(YOUR_TEAM) && s.pokemonName === "Rillaboom")!

      expect(withTailwind.value).toBe(noTailwind.value * 2)
    })

    it("should not mark Speed Tie when the same pokemon is the actual and in the team", () => {
      const flutterMane = new Pokemon("Flutter Mane", { id: "same-id", sps: { spe: 32 }, nature: "Timid" })
      store.updateTeams([new Team("team-1", true, "My Team", [new TeamMember(flutterMane, true)])])

      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "team", teamId: "team-1" })

      const inRange = service.orderedPokemon(flutterMane, field, pokemonEachSide, teamPokemonFrom(store, "team-1"), options)

      const flutter = inRange.filter(s => s.pokemonName === "Flutter Mane")
      expect(flutter.length).toBe(1)
      expect(flutter[0].description).not.toContain(SPEED_TIE)
    })

    it("should not duplicate the team pokemon in Base mode", () => {
      const flutterMane = new Pokemon("Flutter Mane", { id: "same-id", sps: { spe: 32 }, nature: "Timid" })
      store.updateTeams([new Team("team-1", true, "My Team", [new TeamMember(flutterMane, true)])])

      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "team", teamId: "team-1", mode: SpeedCalcMode.Base })

      const inRange = service.orderedPokemon(flutterMane, field, pokemonEachSide, teamPokemonFrom(store, "team-1"), options)

      const flutter = inRange.filter(s => s.pokemonName === "Flutter Mane")
      expect(flutter.length).toBe(1)
      expect(flutter[0].value).toBe(flutterMane.baseSpe)
    })

    it("should not mark Speed Tie in Base mode", () => {
      const flutterMane = new Pokemon("Flutter Mane", { sps: { spe: 32 }, nature: "Timid" })
      store.updateTargets([new Target(flutterMane), new Target(flutterMane.clone())])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "opponents", mode: SpeedCalcMode.Base })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      const flutter = inRange.filter(s => s.pokemonName === "Flutter Mane")
      expect(flutter[0].description).not.toContain(SPEED_TIE)
    })

    it("should not add empty padding for opponents below the no padding threshold", () => {
      store.updateTargets([new Target(new Pokemon("Flutter Mane", { sps: { spe: 32 }, nature: "Timid" }))])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "opponents" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options, 19)

      expect(inRange.some(s => s.isPadding)).toBe(false)
      expect(inRange.length).toBe(2)
    })

    it("should add empty padding for opponents at or above the no padding threshold", () => {
      store.updateTargets([new Target(new Pokemon("Flutter Mane", { sps: { spe: 32 }, nature: "Timid" }))])

      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ filterType: "opponents" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options, 1)

      expect(inRange.some(s => s.isPadding)).toBe(true)
    })

    it("should not fail when showing my team", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ regulation: "MD", showMyTeam: true })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      expect(inRange.length).toBeGreaterThan(2)
    })

    it("should return Pokémon in speed range ordered", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ regulation: "MD" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      for (let index = 0; index < inRange.length; index++) {
        const actual = inRange[index]
        const next = inRange[index + 1]

        if (next) {
          expect(next >= actual).toBeTruthy()
        }
      }
    })

    it("should return Pokémon in speed range ordered with default options", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store))

      for (let index = 0; index < inRange.length; index++) {
        const actual = inRange[index]
        const next = inRange[index + 1]

        if (next) {
          expect(next >= actual).toBeTruthy()
        }
      }
    })

    it("should only include Pokémon from the given setdex on Top Usage All", () => {
      const pokemon = new Pokemon("Torkoal")
      const field = new Field()
      const setdex = { Incineroar: MOVESETS["Incineroar"], Rillaboom: MOVESETS["Rillaboom"] }
      const options = new SpeedCalcOptions({ topUsage: "All", regulation: "MD", setdex })

      const inRange = service.orderedPokemon(pokemon, field, 700, teamPokemonFrom(store), options)

      const names = new Set(inRange.filter(s => !s.isPadding).map(s => s.pokemonName))

      expect(names.has("Incineroar")).toBe(true)
      expect(names.has("Bulbasaur")).toBe(false)
      expect(names.has("Miraidon")).toBe(false)
    })

    it("should cap Top Usage All quantity to the given setdex size", () => {
      const setdex = { Incineroar: MOVESETS["Incineroar"], Rillaboom: MOVESETS["Rillaboom"] }
      const options = new SpeedCalcOptions({ topUsage: "All", setdex })

      expect(options.topUsage).toBe(2)
    })

    it("should fill left side with empty Speed Definitions of actual until have pokemonEachSide value", () => {
      const pokemon = new Pokemon("Torkoal")
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ topUsage: "60" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      const actualIndex = inRange.findIndex(p => p.pokemonName == "Torkoal" && p.description.includes(ACTUAL))
      expect(actualIndex).toBe(30)

      expect(inRange[0].isPadding).toBe(true)
    })

    it("should return only Pokémon informed in options and actual when option target is informed", () => {
      const pokemon = new Pokemon("Lopunny-Mega", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ targetName: "Lopunny-Mega", regulation: "MD" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      expect(inRange.length).toEqual(4)

      for (let index = 0; index < inRange.length; index++) {
        const actual = inRange[index]
        const next = inRange[index + 1]

        if (next) {
          expect(next >= actual).toBeTruthy()
        }
      }
    })

    it("should return Pokémon in speed range ordered when Paralyzed option was activated", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 30
      const options = new SpeedCalcOptions({ paralyzedActive: true })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      for (let index = 0; index < inRange.length; index++) {
        const actual = inRange[index]
        const next = inRange[index + 1]

        if (next) {
          expect(next >= actual).toBeTruthy()
        }
      }
    })

    it("should return Pokémon in speed range reverse ordered when Trick Room was activated", () => {
      const pokemon = new Pokemon("Raging Bolt", { sps: { spe: 13 } })
      const field = new Field({ isTrickRoom: true })
      const pokemonEachSide = 30

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store))

      for (let index = 0; index < inRange.length; index++) {
        const actual = inRange[index]
        const next = inRange[index + 1]

        if (next) {
          expect(next <= actual).toBeTruthy()
        }
      }
    })

    it("should merge Meta and Atual description when speed are equals", () => {
      const pokemon = new Pokemon("Urshifu", { nature: "Adamant", sps: { spe: 32 } })
      const field = new Field()
      const pokemonEachSide = 30

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store))

      const actual = inRange.find(p => p.pokemonName == "Urshifu" && p.description.includes(ACTUAL))
      const quantity = inRange.filter(p => p.pokemonName == "Urshifu" && p.value == 149).length

      expect(actual).not.toBeUndefined()
      expect(quantity).toBe(1)
    })
  })

  describe("Test filter options", () => {
    it("should calculate Base speed", () => {
      const pokemon = new Pokemon("Lopunny-Mega", { sps: { spe: 13 } })
      const field = new Field()
      const pokemonEachSide = 10
      const options = new SpeedCalcOptions({ mode: SpeedCalcMode.Base, regulation: "MD" })

      const inRange = service.orderedPokemon(pokemon, field, pokemonEachSide, teamPokemonFrom(store), options)

      inRange.forEach(r => {
        expect(r.description.includes("Base")).toBe(true)
      })
    })
  })

  describe("meta Pokémon reuse", () => {
    const metaEntries = <T extends { isPadding: boolean; description: string[] }>(inRange: T[]) => inRange.filter(s => !s.isPadding && !s.description.includes(ACTUAL))

    beforeEach(() => applyMeta({ ...EMBEDDED_META, usage: ["Kingambit", "Incineroar", "Basculegion", "Rillaboom", "Sneasler", "Garchomp"] }))

    afterEach(() => applyMeta(EMBEDDED_META))

    it("should reuse the meta Pokémon when the same options are used again", () => {
      const options = new SpeedCalcOptions({ mode: SpeedCalcMode.Base, topUsage: "5" })

      const first = metaEntries(service.orderedPokemon(new Pokemon("Lopunny-Mega"), new Field(), 30, teamPokemonFrom(store), options))
      const second = metaEntries(service.orderedPokemon(new Pokemon("Lopunny-Mega"), new Field(), 30, teamPokemonFrom(store), options))

      expect(first.map(s => `${s.pokemonName} ${s.value}`)).toEqual(["Kingambit 50", "Incineroar 60", "Basculegion 78", "Rillaboom 85", "Sneasler 120"])
      second.forEach((s, i) => expect(s.pokemon).toBe(first[i].pokemon))
    })

    it("should build the meta Pokémon again when other options are used", () => {
      const first = metaEntries(service.orderedPokemon(new Pokemon("Lopunny-Mega"), new Field(), 30, teamPokemonFrom(store), new SpeedCalcOptions({ mode: SpeedCalcMode.Base, topUsage: "5" })))
      const second = metaEntries(service.orderedPokemon(new Pokemon("Lopunny-Mega"), new Field(), 30, teamPokemonFrom(store), new SpeedCalcOptions({ mode: SpeedCalcMode.Base, topUsage: "5" })))

      expect(second.map(s => `${s.pokemonName} ${s.value}`)).toEqual(["Kingambit 50", "Incineroar 60", "Basculegion 78", "Rillaboom 85", "Sneasler 120"])
      second.forEach((s, i) => expect(s.pokemon).not.toBe(first[i].pokemon))
    })
  })

  describe("Test orderPairBySpeed method", () => {
    it("should return first Pokémon as first in pair when it is faster", () => {
      const pokemonOne = new Pokemon("Rillaboom")
      const pokemonTwo = new Pokemon("Raging Bolt")
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should return second Pokémon as first in pair when it is faster", () => {
      const pokemonOne = new Pokemon("Raging Bolt")
      const pokemonTwo = new Pokemon("Rillaboom")
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonTwo.id)
      expect(slower.id).toBe(pokemonOne.id)
    })

    it("should return Pokémon with priority move", () => {
      const pokemonOne = new Pokemon("Raging Bolt", { moveSet: new MoveSet(new Move("Thunderclap"), new Move("Draco Meteor"), new Move("Thunderbolt"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Flutter Mane")
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should consider first Pokémon because the high priority", () => {
      const pokemonOne = new Pokemon("Rillaboom", { moveSet: new MoveSet(new Move("Fake Out"), new Move("Wood Hammer"), new Move("High Horsepower"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Dragonite", { moveSet: new MoveSet(new Move("Extreme Speed"), new Move("Earthquake"), new Move("Scale Shot"), new Move("Protect"), 1) })
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should consider second Pokémon because the high priority", () => {
      const pokemonOne = new Pokemon("Dragonite", { moveSet: new MoveSet(new Move("Extreme Speed"), new Move("Earthquake"), new Move("Scale Shot"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Rillaboom", { moveSet: new MoveSet(new Move("Fake Out"), new Move("Wood Hammer"), new Move("High Horsepower"), new Move("Protect"), 1) })
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonTwo.id)
      expect(slower.id).toBe(pokemonOne.id)
    })

    it("should return faster Pokémon when two attacks have same priority", () => {
      const pokemonOne = new Pokemon("Rillaboom", { moveSet: new MoveSet(new Move("Grassy Glide"), new Move("Wood Hammer"), new Move("Fake Out"), new Move("Protect"), 1), sps: { spe: 8 } })
      const pokemonTwo = new Pokemon("Rillaboom", { moveSet: new MoveSet(new Move("Grassy Glide"), new Move("Wood Hammer"), new Move("Fake Out"), new Move("Protect"), 1), sps: { spe: 9 } })
      const field = new Field({ terrain: "Grassy" })

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonTwo.id)
      expect(slower.id).toBe(pokemonOne.id)
    })

    it("should return Pokémon with Grassy Glide if Grassy Terrain is active", () => {
      const pokemonOne = new Pokemon("Rillaboom", { moveSet: new MoveSet(new Move("Grassy Glide"), new Move("Wood Hammer"), new Move("Fake Out"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Flutter Mane")
      const field = new Field({ terrain: "Grassy" })

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should not consider Grassy Glide as priority if Grassy Terrain is not active", () => {
      const pokemonOne = new Pokemon("Rillaboom", { moveSet: new MoveSet(new Move("Grassy Glide"), new Move("Wood Hammer"), new Move("Fake Out"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Flutter Mane")
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonTwo.id)
      expect(slower.id).toBe(pokemonOne.id)
    })

    it("should consider Helping Hand priority", () => {
      const pokemonOne = new Pokemon("Torkoal", { moveSet: new MoveSet(new Move("Helping Hand"), new Move("Eruption"), new Move("Heat Wave"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Flutter Mane")
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should consider Protect priority", () => {
      const pokemonOne = new Pokemon("Torkoal", { moveSet: new MoveSet(new Move("Protect"), new Move("Weather Ball"), new Move("Eruption"), new Move("Heat Wave"), 1) })
      const pokemonTwo = new Pokemon("Flutter Mane")
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should consider Focus Punch and Avalanche priority", () => {
      const pokemonOne = new Pokemon("Blaziken", { moveSet: new MoveSet(new Move("Focus Punch"), new Move("Double-Edge"), new Move("Heat Crash"), new Move("Knock Off"), 1) })
      const pokemonTwo = new Pokemon("Avalugg", { moveSet: new MoveSet(new Move("Avalanche"), new Move("Double-Edge"), new Move("Icicle Crash"), new Move("Crunch"), 1) })
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should consider Avalanche and Counter priority", () => {
      const pokemonOne = new Pokemon("Blaziken", { moveSet: new MoveSet(new Move("Counter"), new Move("Double-Edge"), new Move("Heat Crash"), new Move("Knock Off"), 1) })
      const pokemonTwo = new Pokemon("Avalugg", { moveSet: new MoveSet(new Move("Avalanche"), new Move("Double-Edge"), new Move("Icicle Crash"), new Move("Crunch"), 1) })
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonTwo.id)
      expect(slower.id).toBe(pokemonOne.id)
    })

    it("should consider Dragon Tail priority", () => {
      const pokemonOne = new Pokemon("Dragonite", { moveSet: new MoveSet(new Move("Dragon Tail"), new Move("Earthquake"), new Move("Scale Shot"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Flutter Mane", { moveSet: new MoveSet(new Move("Trick Room"), new Move("Moonblast"), new Move("Shadow Ball"), new Move("Protect"), 1) })
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should return slower Pokémon as first in pair when Trick Room is active", () => {
      const pokemonOne = new Pokemon("Flutter Mane")
      const pokemonTwo = new Pokemon("Torkoal")
      const field = new Field({ isTrickRoom: true })

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonTwo.id)
      expect(slower.id).toBe(pokemonOne.id)
    })

    it("should return first Pokémon as first in pair when it is slower and Trick Room is active", () => {
      const pokemonOne = new Pokemon("Torkoal")
      const pokemonTwo = new Pokemon("Flutter Mane")
      const field = new Field({ isTrickRoom: true })

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should keep priority above Trick Room", () => {
      const pokemonOne = new Pokemon("Flutter Mane", { moveSet: new MoveSet(new Move("Fake Out"), new Move("Moonblast"), new Move("Shadow Ball"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Torkoal", { moveSet: new MoveSet(new Move("Eruption"), new Move("Heat Wave"), new Move("Weather Ball"), new Move("Protect"), 1) })
      const field = new Field({ isTrickRoom: true })

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should keep the first Pokémon ahead on a speed tie under Trick Room", () => {
      const pokemonOne = new Pokemon("Torkoal", { sps: { spe: 6 } })
      const pokemonTwo = new Pokemon("Torkoal", { sps: { spe: 6 } })
      const field = new Field({ isTrickRoom: true })

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })

    it("should consider Trick Room priority", () => {
      const pokemonOne = new Pokemon("Torkoal", { moveSet: new MoveSet(new Move("Heat Wave"), new Move("Weather Ball"), new Move("Eruption"), new Move("Protect"), 1) })
      const pokemonTwo = new Pokemon("Flutter Mane", { moveSet: new MoveSet(new Move("Trick Room"), new Move("Moonblast"), new Move("Shadow Ball"), new Move("Protect"), 1) })
      const field = new Field()

      const [faster, slower] = service.orderPairBySpeed(pokemonOne, pokemonTwo, field)

      expect(faster.id).toBe(pokemonOne.id)
      expect(slower.id).toBe(pokemonTwo.id)
    })
  })

  describe("min speed", () => {
    it("should return min speed description and Pokémon name", () => {
      const pokemon = new Pokemon("Flutter Mane")
      const field = new Field()

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.pokemonName).toEqual("Flutter Mane")
      expect(speedDefinition.description.includes(MIN)).toBe(true)
    })

    it("should return min speed of Raging Bolt", () => {
      const pokemon = new Pokemon("Raging Bolt")
      const field = new Field()

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(95)
    })

    it("should return min speed of Chien-Pao", () => {
      const pokemon = new Pokemon("Chien-Pao")
      const field = new Field()

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(155)
    })

    it("should return min speed of Chien-Pao with -1 in speed", () => {
      const pokemon = new Pokemon("Chien-Pao", { boosts: { spe: -1 } })
      const field = new Field()

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(103)
    })

    it("should return min speed of Chien-Pao with -6 in speed", () => {
      const pokemon = new Pokemon("Chien-Pao", { boosts: { spe: -6 } })
      const field = new Field()

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(38)
    })

    it("should return min speed of Chien-Pao with +1 in speed", () => {
      const pokemon = new Pokemon("Chien-Pao", { boosts: { spe: 1 } })
      const field = new Field()

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(232)
    })

    it("should return min speed of Chien-Pao with +6 in speed", () => {
      const pokemon = new Pokemon("Chien-Pao", { boosts: { spe: 6 } })
      const field = new Field()

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(620)
    })

    it("should return min speed of Swift Swim Excadrill in the Rain", () => {
      const pokemon = new Pokemon("Kingdra", { ability: new Ability("Swift Swim") })
      const field = new Field({ weather: "Rain" })

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(210)
    })
  })

  describe("min speed with negative nature", () => {
    it("should return min description with negative nature and Pokémon name", () => {
      const pokemon = new Pokemon("Torkoal")
      const field = new Field()

      const speedDefinition = service.minSpeedNegativeNature(pokemon, field)

      expect(speedDefinition.pokemonName).toEqual("Torkoal")
      expect(speedDefinition.description).toEqual([MIN, "Nature -"])
    })

    it("should return min speed with negative nature of Torkoal", () => {
      const pokemon = new Pokemon("Torkoal")
      const field = new Field()

      const speedDefinition = service.minSpeedNegativeNature(pokemon, field)

      expect(speedDefinition.value).toEqual(36)
    })

    it("should return neutral min speed of Torkoal", () => {
      const pokemon = new Pokemon("Torkoal")
      const field = new Field()

      const speedDefinition = service.minSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(40)
      expect(speedDefinition.description).toEqual([MIN])
    })
  })

  describe("max speed with neutral nature", () => {
    it("should return max description without nature and Pokémon name", () => {
      const pokemon = new Pokemon("Flutter Mane")
      const field = new Field()

      const speedDefinition = service.maxSpeedNeutralNature(pokemon, field)

      expect(speedDefinition.pokemonName).toEqual("Flutter Mane")
      expect(speedDefinition.description).toEqual([MAX])
    })

    it("should return max speed with neutral nature of Chien-Pao", () => {
      const pokemon = new Pokemon("Chien-Pao")
      const field = new Field()

      const speedDefinition = service.maxSpeedNeutralNature(pokemon, field)

      expect(speedDefinition.value).toEqual(187)
    })

    it("should not consider item on max speed with neutral nature calculation", () => {
      const pokemon = new Pokemon("Raging Bolt", { item: "Choice Scarf" })
      const field = new Field()

      const speedDefinition = service.maxSpeedNeutralNature(pokemon, field)

      expect(speedDefinition.value).toEqual(127)
    })
  })

  describe("max speed", () => {
    it("should return max speed description and Pokémon name", () => {
      const pokemon = new Pokemon("Flutter Mane")
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.pokemonName).toEqual("Flutter Mane")
      expect(speedDefinition.description).toEqual([MAX, "Nature +"])
    })

    it("should return max speed of Raging Bolt", () => {
      const pokemon = new Pokemon("Raging Bolt")
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(139)
    })

    it("should not consider item on max speed calculation", () => {
      const pokemon = new Pokemon("Raging Bolt", { item: "Choice Scarf" })
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(139)
    })

    it("should return max speed of Chien-Pao", () => {
      const pokemon = new Pokemon("Chien-Pao")
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(205)
    })

    it("should return max speed of a Trick Room Pokémon", () => {
      const pokemon = new Pokemon("Torkoal")
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(79)
    })

    it("should return max speed of Chien-Pao with -1 in speed", () => {
      const pokemon = new Pokemon("Chien-Pao", { boosts: { spe: -1 } })
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(136)
    })

    it("should return max speed of Chien-Pao with -6 in speed", () => {
      const pokemon = new Pokemon("Chien-Pao", { boosts: { spe: -6 } })
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(51)
    })

    it("should return max speed of Chien-Pao with +1 in speed", () => {
      const pokemon = new Pokemon("Chien-Pao", { boosts: { spe: 1 } })
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(307)
    })

    it("should return max speed of Chien-Pao with +6 in speed", () => {
      const pokemon = new Pokemon("Chien-Pao", { boosts: { spe: 6 } })
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(820)
    })

    it("should return max speed of Chien-Pao paralyzed", () => {
      const pokemon = new Pokemon("Chien-Pao", { status: Status.PARALYSIS })
      const field = new Field()

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(102)
    })

    it("should return max speed of Sand Rush Excadrill in the Sand", () => {
      const pokemon = new Pokemon("Excadrill", { ability: new Ability("Sand Rush") })
      const field = new Field({ weather: "Sand" })

      const speedDefinition = service.maxSpeed(pokemon, field)

      expect(speedDefinition.value).toEqual(308)
    })
  })

  describe("maxBooster", () => {
    it("should return max speed of Flutter Mane with Booster Energy", () => {
      const pokemon = new Pokemon("Flutter Mane")
      const field = new Field()

      const speedDefinition = service.maxBooster(pokemon, field)

      expect(speedDefinition.value).toEqual(307)
    })

    it("should return max speed of Flutter Mane with Booster Energy and -1 in boosts", () => {
      const pokemon = new Pokemon("Flutter Mane", { boosts: { spe: -1 } })
      const field = new Field()

      const speedDefinition = service.maxBooster(pokemon, field)

      expect(speedDefinition.value).toEqual(204)
    })
  })

  describe("statistics", () => {
    it("should return meta speed description and Pokémon name from Regulation MD", () => {
      const pokemon = new Pokemon("Lopunny-Mega")
      const field = new Field()
      const regulation = "MD"

      const speedDefinition = service.statistics(pokemon, field, regulation)

      expect(speedDefinition[0].pokemonName).toEqual("Lopunny-Mega")
      expect(speedDefinition[0].value).toEqual(205)
      expect(speedDefinition[0].description.some((d: string) => /\d{1,3}% Usage/.test(d))).toBe(true)
    })

    it("should return meta speed description and Pokémon name for slow Pokémon from Regulation MD", () => {
      const pokemon = new Pokemon("Tyranitar-Mega")
      const field = new Field()
      const regulation = "MD"
      const serviceWithStatistics = new SpeedCalc(() => ({ ...currentMeta(), speed: { "Tyranitar-Mega": TYRANITAR_MEGA_STATISTICS } }))

      const speedDefinition = serviceWithStatistics.statistics(pokemon, field, regulation)

      expect(speedDefinition[0].pokemonName).toEqual("Tyranitar-Mega")
      expect(speedDefinition[0].value).toEqual(91)
      expect(speedDefinition[0].description.some((d: string) => /\d{1,3}% Usage/.test(d))).toBe(true)
    })

    it("should return the Choice Scarf spread with its usage percentage from Regulation MD", () => {
      const pokemon = new Pokemon("Garchomp")
      const field = new Field()
      const serviceWithStatistics = new SpeedCalc(() => ({ ...currentMeta(), speed: { Garchomp: GARCHOMP_STATISTICS } }))

      const speedDefinitions = serviceWithStatistics.statistics(pokemon, field, "MD")

      const scarf = speedDefinitions[speedDefinitions.length - 1]
      expect(speedDefinitions.map(s => s.value)).toEqual([154, 169, 253])
      expect(scarf.description).toEqual(["14% Scarf"])
      expect(scarf.pokemon!.item).toBe("Choice Scarf")
    })

    it("should apply Choice Scarf to the usage spreads and omit the Choice Scarf spread when Choice Scarf is active", () => {
      const pokemon = new Pokemon("Garchomp")
      const field = new Field()
      const serviceWithStatistics = new SpeedCalc(() => ({ ...currentMeta(), speed: { Garchomp: GARCHOMP_STATISTICS } }))

      const speedDefinitions = serviceWithStatistics.statistics(pokemon, field, "MD", true)

      expect(speedDefinitions.map(s => s.value)).toEqual([231, 253])
      expect(speedDefinitions.every(s => s.pokemon!.item === "Choice Scarf")).toBe(true)
      expect(speedDefinitions.map(s => s.description)).toEqual([
        [expect.stringMatching(/% Usage$/), "Scarf"],
        [expect.stringMatching(/% Usage$/), "Scarf"]
      ])
    })

    it("should apply the speed SPs of each usage spread from Regulation MD", () => {
      const pokemon = new Pokemon("Sneasler")
      const field = new Field()
      const serviceWithStatistics = new SpeedCalc(() => ({ ...currentMeta(), speed: { Sneasler: SNEASLER_STATISTICS } }))

      const speedDefinitions = serviceWithStatistics.statistics(pokemon, field, "MD")

      expect(speedDefinitions.map(s => s.value)).toEqual([170, 172, 189])
      expect(speedDefinitions.map(s => s.pokemon!.sps.spe)).toEqual([30, 32, 32])
    })
  })
})
