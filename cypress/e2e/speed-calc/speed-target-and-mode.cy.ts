import { poke } from "@cy-support/e2e"
import { Header } from "@page-object/header"
import { SpeedCalc } from "@page-object/speed-calc"
import { Team } from "@page-object/team"

const header = new Header()
const team = new Team()
const speedCalc = new SpeedCalc()

const ALL_MODES = ["Stats and Meta", "Stats", "Meta", "Base"]
const STATS_ONLY_MODES = ["Stats", "Base"]

describe("Mode restricted by the filter", () => {
  beforeEach(() => {
    header.openSpeedCalc()
    team.importPokemon(poke["tyranitar"])
  })

  it("Should offer every mode while the filter is a regulation with statistics", () => {
    speedCalc.filter("Reg M-C")

    speedCalc.availableModesAre(ALL_MODES)
  })

  it("Should drop the modes that need statistics when the filter is Opponents", () => {
    speedCalc.filter("Opponents")

    speedCalc.availableModesAre(STATS_ONLY_MODES)
  })

  it("Should fall back to Stats when leaving a regulation with a meta mode selected", () => {
    speedCalc.filter("Reg M-C")
    speedCalc.mode("Stats and Meta")

    speedCalc.filter("Opponents")

    speedCalc.modeIs("Stats")
  })

  it("Should keep a stats-only mode untouched when leaving a regulation", () => {
    speedCalc.mode("Base")

    speedCalc.filter("Opponents")

    speedCalc.modeIs("Base")
  })
})

describe("Mode locked by Choice Scarf", () => {
  beforeEach(() => {
    header.openSpeedCalc()
    team.importPokemon(poke["tyranitar"])
  })

  it("Should switch to Stats and lock the mode while Choice Scarf is on, then restore the previous mode", () => {
    speedCalc.filter("Reg M-C")
    speedCalc.mode("Meta")

    speedCalc.choiceScarf()

    speedCalc.modeIs("Stats")
    speedCalc.modeIsDisabled()

    speedCalc.choiceScarf()

    speedCalc.modeIs("Meta")
    speedCalc.modeIsEnabled()
  })
})

describe("Target Pokémon", () => {
  beforeEach(() => {
    header.openSpeedCalc()
    team.importPokemon(poke["tyranitar"])
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("All")
  })

  it("Should narrow the scale to the chosen target and restore it when cleared", () => {
    speedCalc.scaleSettles()

    let fullScale: string[] = []

    speedCalc.distinctPokemonInScale().then(names => {
      fullScale = names

      expect(names).to.have.length.above(2)
    })

    speedCalc.selectTarget("Zangoose")
    speedCalc.scaleSettles()

    speedCalc.scalePokemonAre(["Tyranitar", "Zangoose"])

    speedCalc.clearTarget()
    speedCalc.scaleSettles()

    speedCalc.distinctPokemonInScale().then(names => {
      expect(names).to.deep.eq(fullScale)
    })
  })

  it("Should show the max speed with neutral nature and with positive nature of the target", () => {
    speedCalc.mode("Stats")
    speedCalc.selectTarget("Zangoose")
    speedCalc.scaleSettles()

    speedCalc.pokemonBoxWithSpeedHasDescriptions("Zangoose", 142, ["Max"])
    speedCalc.pokemonBoxWithSpeedHasDescriptions("Zangoose", 156, ["Max", "Nature +"])
  })

  it("Should show the min speed with neutral nature and with negative nature of a Trick Room target", () => {
    speedCalc.mode("Stats")
    speedCalc.selectTarget("Torkoal")
    speedCalc.scaleSettles()

    speedCalc.pokemonBoxWithSpeedHasDescriptions("Torkoal", 40, ["Min"])
    speedCalc.pokemonBoxWithSpeedHasDescriptions("Torkoal", 36, ["Min", "Nature -"])
  })

  it("Should keep the target out of the scale until it is chosen", () => {
    speedCalc.scaleSettles()

    speedCalc.distinctPokemonInScale().then(names => {
      expect(names).to.not.include("Zangoose")
    })

    speedCalc.selectTarget("Zangoose")
    speedCalc.scaleSettles()

    speedCalc.distinctPokemonInScale().then(names => {
      expect(names).to.include("Zangoose")
    })
  })
})

describe("Target cleared by any other filter", () => {
  beforeEach(() => {
    header.openSpeedCalc()
    team.importPokemon(poke["tyranitar"])
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("All")
  })

  it("Should clear the target when the Top Usage changes", () => {
    speedCalc.selectTarget("Zangoose")
    speedCalc.targetIs("Zangoose")

    speedCalc.topUsage("60")

    speedCalc.targetIs("")
  })

  it("Should clear the target when the Mode changes", () => {
    speedCalc.selectTarget("Zangoose")
    speedCalc.targetIs("Zangoose")

    speedCalc.mode("Base")

    speedCalc.targetIs("")
  })

  it("Should clear the target when the filter changes", () => {
    speedCalc.selectTarget("Zangoose")
    speedCalc.targetIs("Zangoose")

    speedCalc.filter("Opponents")

    speedCalc.targetIs("")
  })
})
