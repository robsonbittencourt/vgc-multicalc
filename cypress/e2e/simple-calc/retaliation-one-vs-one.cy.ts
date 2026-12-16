import { poke, visitApp } from "@cy-support/e2e"
import { DamageResult } from "@page-object/damage-result"
import { PokemonBuild } from "@page-object/pokemon-build"

const leftDamageResult = new DamageResult("left-damage-result")

const leftPokemonBuild = new PokemonBuild("left-pokemon")
const rightPokemonBuild = new PokemonBuild("right-pokemon")

describe("Counter in the 1 vs 1", { testIsolation: false }, () => {
  before(() => {
    visitApp()
    leftPokemonBuild.importPokemon(poke["sneasler-counter"])
    rightPokemonBuild.importPokemon(poke["dondozo-zen-headbutt"])
  })

  it("Should deal no damage when the opponent's hit knocks out first", () => {
    leftDamageResult.damageIs(0, 0, 0, 0, 0)
  })

  it("Should return twice the HP lost when Focus Sash leaves 1 HP", () => {
    leftPokemonBuild.toggleEndureItem()

    leftDamageResult.damageIs(0, 120.6, 120.6, 310, 310)
    leftDamageResult.descriptionContains("Dondozo: 310-310 (120.6 - 120.6%) -- guaranteed OHKO")
  })

  it("Should return twice each roll of a hit the user survives", () => {
    rightPokemonBuild.selectAttackTwo()

    leftDamageResult.damageIs(0, 91.8, 108.9, 236, 280)
    leftDamageResult.descriptionContains("50% chance to OHKO")
  })

  it("Should deal no damage against a special move", () => {
    rightPokemonBuild.selectAttackThree()

    leftDamageResult.damageIs(0, 0, 0, 0, 0)
  })

  it("Should return twice the HP lost when Focus Band leaves 1 HP below full HP", () => {
    rightPokemonBuild.selectAttackOne()
    leftPokemonBuild.selectItem("Focus Band")
    leftPokemonBuild.hpPercentage(50)
    leftPokemonBuild.toggleEndureItem()

    leftDamageResult.damageIs(0, 59.9, 59.9, 154, 154)
    leftDamageResult.descriptionContains("guaranteed 2HKO after Leftovers recovery")
  })
})
