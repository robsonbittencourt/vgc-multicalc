import { poke } from "@cy-support/e2e"
import { Header } from "@page-object/header"
import { PokemonBuild } from "@page-object/pokemon-build"
import { Team } from "@page-object/team"
import { TeamsWidget } from "@page-object/teams-widget"

const header = new Header()
const team = new Team()
const teamsWidget = new TeamsWidget()
const leftPokemonBuild = new PokemonBuild("left-pokemon")

describe("Move type icon", () => {
  beforeEach(() => {
    header.openTeamVsMany()
    teamsWidget.delete("Team 1")
  })

  it("Should show Hyper Voice as Fairy when Sylveon has Pixilate", () => {
    const build = team.add("Sylveon")

    build.selectAbility("Pixilate")
    build.changeAttackOneByFilter("Hyper Voice", "Hyper Voice")

    build.moveTypeIconIs(1, "Fairy")
  })

  it("Should show Hyper Voice as Normal when Sylveon has Cute Charm", () => {
    const build = team.add("Sylveon")

    build.selectAbility("Cute Charm")
    build.changeAttackOneByFilter("Hyper Voice", "Hyper Voice")

    build.moveTypeIconIs(1, "Normal")
  })
})

describe("Move type icon with Terastal", () => {
  beforeEach(() => {
    header.openOneVsOne()
  })

  it("Should show Tera Starstorm as Stellar when Terapagos is terastallized", () => {
    leftPokemonBuild.importPokemon(poke["terapagos-terastal"])
    leftPokemonBuild.moveTypeIconIs(1, "Normal")

    leftPokemonBuild.terastalyze()

    leftPokemonBuild.moveTypeIconIs(1, "Stellar")
  })
})
