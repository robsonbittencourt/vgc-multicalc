import { smoke } from "@cy-support/smoke"
import { poke } from "@cy-support/e2e"
import { openSpeedCalcWithEmptyTeam } from "@cy-support/setup"
import { PokemonBuild } from "@page-object/pokemon-build"
import { SpeedCalc } from "@page-object/speed-calc"
import { SpeedInsights } from "@page-object/speed-insights"
import { Team } from "@page-object/team"
import { SPEED_STATISTICS_REG_MC } from "@data/speed-statistics-reg-mc"

const team = new Team()
const speedCalc = new SpeedCalc()
const insights = new SpeedInsights()
const scarfUsers = Object.entries(SPEED_STATISTICS_REG_MC).filter(([name, data]) => !name.includes("-Mega") && data.statistics.some(s => s.type === "scarf"))
const [scarfUser, scarfUserData] = scarfUsers[0]
const scarfIsTheMostUsed = scarfUsers.find(([, data]) => data.choiceScarfIsMoreUsed)![0]
const scarfIsNotTheMostUsed = scarfUsers.find(([, data]) => !data.choiceScarfIsMoreUsed)![0]

describe("Of the selected Pokémon", () => {
  beforeEach(() => {
    openSpeedCalcWithEmptyTeam()
    team.importPokemon(poke["incineroar"])
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("60")
    speedCalc.scaleSettles()
  })

  smoke("Should describe the speed range of the Pokémon being edited", () => {
    insights.cardIsVisible()
    insights.nameIs("Incineroar")

    insights.baseIs(60)
  })

  it("Should keep the neutral range and the nature variants consistent", () => {
    insights.neutralRangeIsConsistent()
    insights.positiveNatureBeatsNeutralMax()
    insights.negativeNatureIsBelowNeutralMin()
  })

  it("Should list what the metagame uses for that Pokémon", () => {
    insights.usageListIsVisible()
  })
})

describe("Labels following the SP toggle", () => {
  beforeEach(() => {
    openSpeedCalcWithEmptyTeam()
  })

  it("Should switch the labels between EVs and SPs with the toggle", () => {
    team.importPokemon(poke["incineroar"])
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("60")
    speedCalc.scaleSettles()

    insights.positiveLabelIs("SP 32")
    insights.negativeLabelIs("SP 0")

    new PokemonBuild("your-team").toggleSpsMode()

    insights.positiveLabelIs("EV 252")
    insights.negativeLabelIs("EV 0")
  })
})

describe("Highlighting the most used spread", () => {
  beforeEach(() => {
    openSpeedCalcWithEmptyTeam()
  })

  it("Should point the most common speed only once", () => {
    team.add("Garchomp")
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("60")
    speedCalc.scaleSettles()

    insights.usageListIsVisible()
    insights.mostCommonSpeedIsHighlighted()
    insights.mostCommonSpeedIsHighlightedOnce()
  })
})

describe("Item modifications", () => {
  beforeEach(() => {
    openSpeedCalcWithEmptyTeam()
  })

  it("Should describe the Choice Scarf speed of a Pokémon that uses it", () => {
    team.add(scarfUser)
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("60")
    speedCalc.scaleSettles()

    insights.baseIs(scarfUserData.baseSpeed)
    insights.scarfInsightIsVisible(scarfUser)
  })

  it("Should say the Choice Scarf is the most used item only when it is", () => {
    team.add(scarfIsTheMostUsed)
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("60")
    speedCalc.scaleSettles()

    insights.scarfInsightIsVisible(scarfIsTheMostUsed)
    insights.scarfIsTheMostUsedItem()
  })

  it("Should not claim the Choice Scarf is the most used item when it is not", () => {
    team.add(scarfIsNotTheMostUsed)
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("60")
    speedCalc.scaleSettles()

    insights.scarfInsightIsVisible(scarfIsNotTheMostUsed)
    insights.scarfIsNotTheMostUsedItem()
  })

  it("Should not show any Choice Scarf line for a Pokémon that does not use it", () => {
    team.importPokemon(poke["incineroar"])
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("60")
    speedCalc.scaleSettles()

    insights.usageListIsVisible()
    insights.scarfInsightIsHidden()
  })
})

describe("Without statistics", () => {
  beforeEach(() => {
    openSpeedCalcWithEmptyTeam()
  })

  it("Should not break when the Pokémon has no metagame statistics", () => {
    team.add("Zangoose")
    speedCalc.filter("Reg M-C")
    speedCalc.topUsage("60")
    speedCalc.scaleSettles()

    insights.cardIsHidden()
    insights.usageListIsHidden()

    speedCalc.speedInOrder()
  })
})
