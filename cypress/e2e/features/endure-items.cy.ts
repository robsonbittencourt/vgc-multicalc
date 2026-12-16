import { poke, visitApp } from "@cy-support/e2e"
import { DamageResult } from "@page-object/damage-result"
import { PokemonBuild } from "@page-object/pokemon-build"

const leftDamageResult = new DamageResult("left-damage-result")
const rightDamageResult = new DamageResult("right-damage-result")

const leftPokemonBuild = new PokemonBuild("left-pokemon")
const rightPokemonBuild = new PokemonBuild("right-pokemon")

describe("Focus Sash and Focus Band", { testIsolation: false }, () => {
  before(() => {
    visitApp()
    leftPokemonBuild.importPokemon(poke["dondozo-zen-headbutt"])
    rightPokemonBuild.importPokemon(poke["sneasler-counter"])
  })

  it("Should knock out through Focus Sash while it is turned off", () => {
    rightPokemonBuild.endureItemIsOff()

    leftDamageResult.descriptionNotContains("Focus Sash")
    leftDamageResult.descriptionContains("guaranteed OHKO")
  })

  it("Should survive the knock out hit with 1 HP when Focus Sash is turned on", () => {
    rightPokemonBuild.toggleEndureItem()

    rightPokemonBuild.endureItemIsOn()
    leftDamageResult.descriptionContains("Focus Sash Sneasler: 252-300 (161.5 - 192.3%) -- guaranteed 2HKO")
    rightDamageResult.surviveWithThisHpAmmount(1)
  })

  it("Should disable Focus Sash and explain why when the HP is not full", () => {
    rightPokemonBuild.hpPercentage(99)

    rightPokemonBuild.endureItemIsDisabled()
    rightPokemonBuild.endureItemTooltipIs("Only works at full HP")
    leftDamageResult.descriptionNotContains("Focus Sash")
    leftDamageResult.descriptionContains("guaranteed OHKO")
  })

  it("Should enable Focus Sash again when the HP is full", () => {
    rightPokemonBuild.hpPercentage(100)

    rightPokemonBuild.endureItemIsEnabled()
    leftDamageResult.descriptionContains("Focus Sash Sneasler")
  })

  it("Should turn the item off when another item is selected", () => {
    rightPokemonBuild.selectItem("Focus Band")

    rightPokemonBuild.endureItemIsOff()
    leftDamageResult.descriptionNotContains("Focus Band")
    leftDamageResult.descriptionContains("guaranteed OHKO")
  })

  it("Should let Focus Band survive with 1 HP when the HP is not full", () => {
    rightPokemonBuild.hpPercentage(50)
    rightPokemonBuild.toggleEndureItem()

    rightPokemonBuild.endureItemIsEnabled()
    rightPokemonBuild.endureItemIsOn()
    leftDamageResult.descriptionContains("Focus Band Sneasler: 252-300 (161.5 - 192.3%) -- guaranteed 2HKO")
    rightDamageResult.surviveWithThisHpAmmount(1)
  })

  it("Should hide the button for an item that does not survive the hit", () => {
    rightPokemonBuild.hpPercentage(100)
    rightPokemonBuild.selectItem("Leftovers")

    rightPokemonBuild.endureItemIsHidden()
  })
})

describe("Sturdy", { testIsolation: false }, () => {
  before(() => {
    visitApp()
    leftPokemonBuild.importPokemon(poke["sneasler-counter"])
    rightPokemonBuild.importPokemon(poke["aggron-sturdy"])
    leftPokemonBuild.selectAttackTwo()
  })

  it("Should knock out through Sturdy while it is turned off", () => {
    rightPokemonBuild.abilityCheckIsVisible()
    rightPokemonBuild.abilityIsNotActivated()

    leftDamageResult.descriptionContains("Aggron: 244-292 (137.8 - 164.9%) -- guaranteed OHKO")
  })

  it("Should survive the knock out hit with 1 HP when Sturdy is turned on", () => {
    rightPokemonBuild.activateAbility()

    rightPokemonBuild.abilityIsActivated()
    leftDamageResult.descriptionContains("Sturdy Aggron: 244-292 (137.8 - 164.9%) -- guaranteed 2HKO after Leftovers recovery")
    rightDamageResult.surviveWithThisHpAmmount(1)
  })

  it("Should disable Sturdy and explain why when the HP is not full", () => {
    rightPokemonBuild.hpPercentage(99)

    rightPokemonBuild.abilityCheckIsDisabled()
    rightPokemonBuild.abilityCheckTooltipIs("Only works at full HP")
    leftDamageResult.descriptionContains("guaranteed OHKO")
  })
})
