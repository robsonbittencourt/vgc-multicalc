import { Header } from "@page-object/header"
import { PokemonBuild } from "@page-object/pokemon-build"

const header = new Header()
const build = new PokemonBuild("left-pokemon")

describe("Commander boosts", () => {
  beforeEach(() => {
    header.openOneVsOne()
    build.selectPokemonByFilter("Dondozo", "Dondozo")
  })

  it("Should add +2 to the current boosts and remove only that when turned off", () => {
    build.selectStatsModifier("atk", "+1")
    build.selectStatsModifier("def", "-3")

    build.activateCommander()

    build.commanderIsActivated()
    build.boostsAre(3, -1, 2, 2, 2)

    build.deactivateCommander()

    build.commanderNotActivated()
    build.boostsAre(1, -3, 0, 0, 0)
  })

  it("Should keep a manual change made with Commander active when turned off", () => {
    build.activateCommander()
    build.selectStatsModifier("atk", "-3")

    build.deactivateCommander()

    build.boostsAre(-5, 0, 0, 0, 0)
  })

  it("Should stop at +6 when turned on and at -6 when turned off", () => {
    build.selectStatsModifier("atk", "+5")
    build.activateCommander()
    build.boostsAre(6, 2, 2, 2, 2)

    build.selectStatsModifier("def", "-5")
    build.deactivateCommander()

    build.boostsAre(5, -6, 0, 0, 0)
  })
})

describe("Battle Bond boosts", () => {
  beforeEach(() => {
    header.openOneVsOne()
    build.selectPokemonByFilter("Greninja-Bond", "Greninja-Bond")
  })

  it("Should add +1 to Atk, SpA and Spe and remove only that when turned off", () => {
    build.selectStatsModifier("def", "+2")
    build.selectStatsModifier("spe", "+6")

    build.toggleBattleBond()

    build.battleBondIsActivated()
    build.boostsAre(1, 2, 1, 0, 6)

    build.toggleBattleBond()

    build.battleBondIsDeactivated()
    build.boostsAre(0, 2, 0, 0, 6)
  })

  it("Should keep a manual change made with Battle Bond active when turned off", () => {
    build.toggleBattleBond()
    build.selectStatsModifier("atk", "-2")

    build.toggleBattleBond()

    build.boostsAre(-3, 0, 0, 0, 0)
  })
})

describe("Special Order boosts", () => {
  beforeEach(() => {
    header.openOneVsOne()
  })

  it("Should add +1 SpA to the current boosts when mega evolving and remove it when reverting", () => {
    build.selectPokemonByFilter("Tatsugiri", "Tatsugiri")
    build.selectStatsModifier("atk", "+1")
    build.selectStatsModifier("spa", "+2")

    build.toggleMega()

    build.nameIs("Tatsugiri-Mega")
    build.boostsAre(1, 0, 3, 0, 0)

    build.toggleMega()

    build.nameIs("Tatsugiri")
    build.boostsAre(1, 0, 2, 0, 0)
  })

  it("Should keep manual SpA changes between mega evolving and reverting", () => {
    build.selectPokemonByFilter("Tatsugiri", "Tatsugiri")
    build.selectStatsModifier("spa", "+1")

    build.toggleMega()
    build.boostsAre(0, 0, 2, 0, 0)

    build.selectStatsModifier("spa", "--")
    build.toggleMega()
    build.boostsAre(0, 0, -1, 0, 0)

    build.selectStatsModifier("spa", "--")
    build.toggleMega()
    build.boostsAre(0, 0, 1, 0, 0)

    build.toggleMega()
    build.boostsAre(0, 0, 0, 0, 0)
  })

  it("Should remove the +1 SpA when reverting a Tatsugiri-Mega chosen directly", () => {
    build.selectPokemonByFilter("Tatsugiri-Mega", "Tatsugiri-Mega")
    build.boostsAre(0, 0, 1, 0, 0)

    build.toggleMega()

    build.nameIs("Tatsugiri")
    build.boostsAre(0, 0, 0, 0, 0)
  })
})
