import { poke, visitApp } from "@cy-support/e2e"
import { MOBILE_SHARED_SUITE, goToSimpleCalcMobile } from "@cy-support/setup"
import { Opponent } from "@page-object/opponent"
import { PokemonBuildMobile } from "@page-object/pokemon-build-mobile"

const build = new PokemonBuildMobile()
const opponents = new Opponent()

describe("Counter with Focus Sash in the mobile 1 vs 1", MOBILE_SHARED_SUITE, () => {
  before(() => {
    visitApp()
    goToSimpleCalcMobile()

    build.activateLeftPokemon()
    build.importPokemon(poke["sneasler-counter"])

    build.activateRightPokemon()
    build.importPokemon(poke["dondozo-zen-headbutt"])

    build.activateLeftPokemon()
  })

  it("Should deal no damage while Focus Sash is turned off", () => {
    build.endureItemIsOff()

    opponents.get("Dondozo").damageIs(0, 0)
  })

  it("Should return twice the HP lost when Focus Sash is turned on", () => {
    build.toggleEndureItem()

    build.endureItemIsOn()
    opponents.get("Dondozo").damageIs(120.6, 120.6)
    opponents.get("Dondozo").descriptionContains("310-310")
  })

  it("Should disable Focus Sash and explain why when the HP is not full", () => {
    build.hpPercentage(99)

    build.endureItemIsDisabled()
    build.endureItemTooltipIs("Only works at full HP")
    opponents.get("Dondozo").damageIs(0, 0)
  })

  it("Should return twice the HP lost again when the HP is full", () => {
    build.hpPercentage(100)

    build.endureItemIsEnabled()
    opponents.get("Dondozo").damageIs(120.6, 120.6)
  })
})
