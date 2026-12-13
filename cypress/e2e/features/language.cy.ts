import { goToTeamVsManyMobile, MOBILE_SUITE, setUpDefaultTeam } from "@cy-support/setup"
import { BottomNav } from "@page-object/bottom-nav"
import { Header } from "@page-object/header"
import { HeaderMobile } from "@page-object/header-mobile"
import { Opponent } from "@page-object/opponent"
import { PokemonBuild } from "@page-object/pokemon-build"
import { TeamsWidget } from "@page-object/teams-widget"

const header = new Header()
const headerMobile = new HeaderMobile()
const bottomNav = new BottomNav()
const leftPokemonBuild = new PokemonBuild("left-pokemon")
const teamsWidget = new TeamsWidget()
const opponents = new Opponent()

describe("Language", () => {
  it("Should mark the current language in the menu", () => {
    header.selectedLanguageIs("en")

    header.selectLanguage("ja")

    header.selectedLanguageIs("ja")
  })

  it("Should show and search the move names in Spanish", () => {
    header.selectLanguage("es")

    leftPokemonBuild.changeAttackOneByFilter("puño fu", "Fire Punch")

    leftPokemonBuild.attackIs(1, "Puño Fuego")
  })

  it("Should show and search the move names in Latin American Spanish", () => {
    header.selectLanguage("es-419")

    leftPokemonBuild.changeAttackOneByFilter("supercal", "Overheat")

    leftPokemonBuild.attackIs(1, "Supercalor")
  })

  it("Should search the Japanese move names typed in hiragana", () => {
    header.selectLanguage("ja")

    leftPokemonBuild.changeAttackOneByFilter("おーばーひ", "Overheat")

    leftPokemonBuild.attackIs(1, "オーバーヒート")
  })

  it("Should search a Korean Mega typed in the order of the game", () => {
    header.selectLanguage("ko")

    leftPokemonBuild.selectPokemonByFilter("메가리자몽", "Charizard-Mega-X")

    leftPokemonBuild.nameIs("리자몽-메가-X")
  })

  it("Should search a German item typed without the sharp s", () => {
    leftPokemonBuild.selectPokemon("Incineroar")
    header.selectLanguage("de")

    leftPokemonBuild.selectItemByFilter("heiss-orb", "Flame Orb")

    leftPokemonBuild.itemIs("Heiß-Orb")
  })

  it("Should search a French ability typed without the ligature", () => {
    leftPokemonBuild.selectPokemon("Lucario")
    header.selectLanguage("fr")

    leftPokemonBuild.selectAbilityByFilter("coeur noble", "Justified")

    leftPokemonBuild.abilityIs("Cœur Noble")
  })

  it("Should search by the English name in another language", () => {
    header.selectLanguage("ja")

    leftPokemonBuild.changeAttackOneByFilter("overhe", "Overheat")

    leftPokemonBuild.attackIs(1, "オーバーヒート")
  })

  it("Should go back to the English names", () => {
    header.selectLanguage("es")
    leftPokemonBuild.changeAttackOneByFilter("puño fu", "Fire Punch")

    header.selectLanguage("en")

    leftPokemonBuild.attackIs(1, "Fire Punch")
  })

  it("Should keep the language after reloading the page", () => {
    header.selectLanguage("es")
    leftPokemonBuild.changeAttackOneByFilter("puño fu", "Fire Punch")

    cy.reload()

    leftPokemonBuild.attackIs(1, "Puño Fuego")
  })
})

describe("Team names in another language", () => {
  beforeEach(() => {
    setUpDefaultTeam()
    header.selectLanguage("es")
  })

  it("Should translate the default name of a team", () => {
    teamsWidget.teamNameIs("Equipo 1")
    teamsWidget.activeTeamNameIs("Equipo 1")
  })

  it("Should keep the name typed by the user", () => {
    teamsWidget.updateTeamName("Team Rain [old]")

    teamsWidget.teamNameIs("Team Rain [old]")
    teamsWidget.activeTeamNameIs("Team Rain [old]")
  })

  it("Should not change the name while it is the same as a default one", () => {
    teamsWidget.updateTeamName("Team 10")

    header.selectLanguage("en")

    teamsWidget.activeTeamNameIs("Team 10")
  })

  it("Should keep the typed name in the list of opponents", () => {
    teamsWidget.updateTeamName("Rain")

    opponents.selectSource("Rain")

    opponents.sourceIs("Rain")
  })
})

describe("Language in the url", () => {
  it("Should open the site in the language of the url", () => {
    cy.visit("/ja/one-vs-one/")

    header.selectedLanguageIs("ja")
  })

  it("Should change the url keeping the page and its data", () => {
    leftPokemonBuild.changeAttackOneByFilter("fire pu", "Fire Punch")

    header.openOneVsOne().selectLanguage("es").pathIs("/es/one-vs-one/")
    leftPokemonBuild.attackIs(1, "Puño Fuego")

    header.selectLanguage("en").pathIs("/one-vs-one/")
    leftPokemonBuild.attackIs(1, "Fire Punch")
  })

  it("Should keep the language in the links of the menu", () => {
    header.selectLanguage("pt-BR")

    header.openSpeedCalc().pathIs("/pt-br/speed-calc/")
  })

  it("Should keep the chosen language when going back to a page opened in another one", () => {
    header.selectLanguage("es").openSpeedCalc().openTypeCalc().selectLanguage("ja").pathIs("/ja/type-calc/")

    cy.go("back")

    header.pathIs("/ja/speed-calc/").selectedLanguageIs("ja")
  })
})

describe("Language in the url on mobile", MOBILE_SUITE, () => {
  it("Should stay on the same tab and go back to the main one in the chosen language", () => {
    goToTeamVsManyMobile()
    bottomNav.goTo("Modifiers")

    headerMobile.selectLanguage("fr").pathIs("/fr/team-vs-many/")
    bottomNav.activeTabIs("Modificateurs")

    headerMobile.androidBack().pathIs("/fr/team-vs-many/")
    bottomNav.activeTabIs("Résultats")
  })
})
