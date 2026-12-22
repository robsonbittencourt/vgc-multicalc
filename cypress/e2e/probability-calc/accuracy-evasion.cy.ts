import { poke } from "@cy-support/e2e"
import { Header } from "@page-object/header"
import { PokemonBuild } from "@page-object/pokemon-build"
import { PokemonProbability } from "@page-object/pokemon-probability"
import { ProbabilityCard } from "@page-object/probability-card"
import { ProbabilityField } from "@page-object/probability-field"
import { ProbabilityTarget } from "@page-object/probability-target"
import { Team } from "@page-object/team"

const header = new Header()
const team = new Team()
const probabilityField = new ProbabilityField()
const probabilityTarget = new ProbabilityTarget()
const pokemonProbability = new PokemonProbability()
const pokemonBuild = new PokemonBuild("your-team")

const singleTargetCard = new ProbabilityCard("single-target")
const spreadTargetCard = new ProbabilityCard("spread-target")

describe("Opponent evasion", () => {
  beforeEach(() => {
    header.openProbabilityCalc()
    team.importPokemon(poke["chi-yu"])
    pokemonBuild.nameIs("Chi-Yu")
  })

  it("Should lower the accuracy of Overheat when the opponent raises its evasion", () => {
    team.selectPokemon("Chi-Yu").selectAttackOne()

    probabilityTarget.selectEvasionStage("+1")

    pokemonProbability.accuracyIs("67")
    singleTargetCard.singleTargetTurnIs(1, "67", "67", "33", "33")
  })

  it("Should cancel the opponent evasion with the same accuracy stage", () => {
    team.selectPokemon("Chi-Yu").selectAttackOne()

    probabilityTarget.selectEvasionStage("+1")
    pokemonProbability.selectAccuracyStage("+1")

    pokemonProbability.accuracyIs("90")
  })

  it("Should cap the accuracy at one hundred percent", () => {
    team.selectPokemon("Chi-Yu").selectAttackOne()

    pokemonProbability.selectAccuracyStage("+1")

    pokemonProbability.accuracyIs("100")
  })

  it("Should apply the opponent evasion to both targets of a spread move", () => {
    team.selectPokemon("Chi-Yu").selectAttackTwo()

    probabilityTarget.selectEvasionStage("+1")

    pokemonProbability.accuracyIs("67")
    spreadTargetCard.spreadTargetTurnIs(1, "44.9", "89.1", "10.9")
  })
})

describe("Opponent accuracy modifiers", () => {
  beforeEach(() => {
    header.openProbabilityCalc()
    team.importPokemon(poke["chi-yu"])
    pokemonBuild.nameIs("Chi-Yu")
    team.selectPokemon("Chi-Yu").selectAttackOne()
  })

  it("Should lower the accuracy with Bright Powder", () => {
    probabilityTarget.toggleBrightPowder()

    pokemonProbability.accuracyIs("81")
  })

  it("Should lower the accuracy with Sand Veil only under Sandstorm", () => {
    probabilityTarget.toggleSandVeil()

    pokemonProbability.accuracyIs("90")

    probabilityField.toggleSand()

    pokemonProbability.accuracyIs("72")
  })

  it("Should lower the accuracy with Snow Cloak only under Snow", () => {
    probabilityTarget.toggleSnowCloak()

    pokemonProbability.accuracyIs("90")

    probabilityField.toggleSnow()

    pokemonProbability.accuracyIs("72")
  })

  it("Should halve the accuracy with Tangled Feet", () => {
    probabilityTarget.toggleTangledFeet()

    pokemonProbability.accuracyIs("45")
  })

  it("Should keep only one opponent ability on at a time", () => {
    probabilityTarget.toggleSandVeil()
    probabilityTarget.sandVeilIsOn()

    probabilityTarget.toggleTangledFeet()

    probabilityTarget.tangledFeetIsOn()
    probabilityTarget.sandVeilIsOff()
    pokemonProbability.accuracyIs("45")
  })

  it("Should keep the opponent conditions after leaving the calc", () => {
    probabilityTarget.toggleBrightPowder()
    probabilityTarget.selectEvasionStage("+1")
    pokemonProbability.accuracyIs("60")

    header.openTypeCalc()
    header.openProbabilityCalc()

    probabilityTarget.brightPowderIsOn()
    probabilityTarget.evasionStageIs("+1")
    pokemonProbability.accuracyIs("60")
  })

  it("Should raise the accuracy with Zoom Lens when the target already moved", () => {
    pokemonBuild.selectItem("Zoom Lens")
    probabilityTarget.selectEvasionStage("+1")
    pokemonProbability.accuracyIs("67")

    probabilityTarget.toggleAlreadyMoved()

    pokemonProbability.accuracyIs("81")
  })

  it("Should not offer Target Already Moved without Zoom Lens", () => {
    probabilityTarget.alreadyMovedIsHidden()
  })
})

describe("Accuracy stage in the Pokémon build", () => {
  beforeEach(() => {
    header.openProbabilityCalc()
  })

  it("Should offer the accuracy stage when the Pokémon knows Coil and keep it in sync", () => {
    team.importPokemon(poke["milotic-coil"])
    pokemonBuild.nameIs("Milotic")

    team.selectPokemon("Milotic").selectAttackTwo()

    pokemonProbability.accuracyIs("60")

    pokemonBuild.selectAccuracyStage("+1")

    pokemonProbability.accuracyStageIs("+1")
    pokemonProbability.accuracyIs("80")

    pokemonProbability.selectAccuracyStage("-1")

    pokemonBuild.accuracyStageIs("-1")
    pokemonProbability.accuracyIs("45")
  })

  it("Should keep the accuracy stage of each Pokémon", () => {
    team.importPokemon(poke["milotic-coil"])
    pokemonBuild.nameIs("Milotic")
    pokemonBuild.selectAccuracyStage("+1")
    pokemonProbability.accuracyStageIs("+1")

    team.selectPokemon("Dragonite")

    pokemonProbability.accuracyStageIs("--")

    team.selectPokemon("Milotic")

    pokemonProbability.accuracyStageIs("+1")
  })

  it("Should not offer the accuracy stage when the Pokémon does not know Coil", () => {
    team.importPokemon(poke["chi-yu"])
    pokemonBuild.nameIs("Chi-Yu")

    pokemonBuild.accuracyStageIsHidden()
  })
})
