import { poke, visitApp } from "@cy-support/e2e"
import { DamageResult } from "@page-object/damage-result"
import { PokemonBuild } from "@page-object/pokemon-build"

const leftDamageResult = new DamageResult("left-damage-result")

const leftPokemonBuild = new PokemonBuild("left-pokemon")
const rightPokemonBuild = new PokemonBuild("right-pokemon")

describe("Times used in a row", { testIsolation: false }, () => {
  before(() => {
    visitApp()
    leftPokemonBuild.importPokemon(poke["dragapult-draco-meteor"])
    rightPokemonBuild.importPokemon(poke["incineroar"])
  })

  it("Should show the times used for a move that changes stats over the uses", () => {
    leftPokemonBuild.timesUsedIsVisible()
    leftDamageResult.damageIs(0, 69.1, 82, 139, 165)
    leftDamageResult.descriptionContains("guaranteed 2HKO")
  })

  it("Should add up every use with the Sp. Atk lowered after each one", () => {
    leftPokemonBuild.timesUsed(3)

    leftDamageResult.damageIs(0, 126.8, 151.2, 139, 165)
    leftDamageResult.rollsHaveUses(3)
    leftDamageResult.descriptionContains("Draco Meteor over 3 turns")
    leftDamageResult.descriptionContains("guaranteed KO in 3 turns")
  })

  it("Should go back to a single use", () => {
    leftPokemonBuild.timesUsed(1)

    leftDamageResult.damageIs(0, 69.1, 82, 139, 165)
    leftDamageResult.descriptionNotContains("over 3 turns")
  })

  it("Should hide the times used for a move that does not change stats", () => {
    leftPokemonBuild.selectAttackTwo()

    leftPokemonBuild.timesUsedIsNotVisible()
  })
})

describe("Metronome use", { testIsolation: false }, () => {
  before(() => {
    visitApp()
    leftPokemonBuild.importPokemon(poke["dragapult-draco-meteor"])
    rightPokemonBuild.importPokemon(poke["incineroar"])
    leftPokemonBuild.selectItem("Metronome")
  })

  it("Should show the Metronome use for a damaging move", () => {
    leftPokemonBuild.useInARowIsVisible()
    leftDamageResult.damageIs(0, 46.2, 55.2, 93, 111)
  })

  it("Should boost the fourth use in a row by 1.6x", () => {
    leftPokemonBuild.useInARow(4)

    leftDamageResult.damageIs(0, 74.1, 88.5, 149, 178)
    leftDamageResult.descriptionContains("Metronome (1.6x) Dragapult Draco Meteor")
    leftDamageResult.descriptionContains("guaranteed 2HKO")
  })

  it("Should double the damage from the sixth use in a row", () => {
    leftPokemonBuild.useInARow(6)

    leftDamageResult.damageIs(0, 92.5, 110.4, 186, 222)
    leftDamageResult.descriptionContains("Metronome (2x) Dragapult Draco Meteor")
    leftDamageResult.descriptionContains("56.3% chance to OHKO")
  })

  it("Should hide the Metronome use for a status move", () => {
    leftPokemonBuild.selectAttackFour()

    leftPokemonBuild.useInARowIsNotVisible()
  })

  it("Should hide the Metronome use without the Metronome", () => {
    leftPokemonBuild.selectAttackOne()
    leftPokemonBuild.selectItem("Choice Specs")

    leftPokemonBuild.useInARowIsNotVisible()
  })
})

describe("Times used in a row for a move that raises the Sp. Atk on the charge turn", { testIsolation: false }, () => {
  before(() => {
    visitApp()
    leftPokemonBuild.importPokemon(poke["archaludon-stamina"])
    rightPokemonBuild.importPokemon(poke["incineroar"])
  })

  it("Should show the times used for Electro Shot", () => {
    leftPokemonBuild.timesUsedIsVisible()
    leftDamageResult.descriptionNotContains("over 2 turns")
  })

  it("Should add up every use with the Sp. Atk raised before each one", () => {
    leftPokemonBuild.timesUsed(2)

    leftDamageResult.rollsHaveUses(2)
    leftDamageResult.descriptionContains("Electro Shot over 2 turns (stat changes considered)")
  })
})

describe("Times used in a row for Tera Blast Stellar", { testIsolation: false }, () => {
  before(() => {
    visitApp()
    leftPokemonBuild.importPokemon(poke["porygon2"])
    rightPokemonBuild.importPokemon(poke["incineroar"])
    leftPokemonBuild.selectAttackFour()
    leftPokemonBuild.selectTeraType("Stellar")
  })

  it("Should hide the times used for Tera Blast without the Terastal", () => {
    leftPokemonBuild.timesUsedIsNotVisible()
  })

  it("Should show the times used for Tera Blast when Terastallized to Stellar", () => {
    leftPokemonBuild.terastalyze()

    leftPokemonBuild.timesUsedIsVisible()
  })

  it("Should add up every use with the Attack and Sp. Atk lowered after each one", () => {
    leftPokemonBuild.timesUsed(2)

    leftDamageResult.rollsHaveUses(2)
    leftDamageResult.descriptionContains("Tera Blast (100 BP) over 2 turns (stat changes considered)")
  })

  it("Should go back to a single use when leaving the Terastal", () => {
    leftPokemonBuild.terastalyze()

    leftPokemonBuild.timesUsedIsNotVisible()
    leftDamageResult.descriptionNotContains("over 2 turns")
  })
})
