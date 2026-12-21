import { smoke } from "@cy-support/smoke"
import { poke } from "@cy-support/e2e"
import { ImportModal } from "@page-object/import-modal"
import { Opponent } from "@page-object/opponent"
import { PokemonBuild } from "@page-object/pokemon-build"
import { Snackbar } from "@page-object/snackbar"
import { Team } from "@page-object/team"
import { TeamsWidget } from "@page-object/teams-widget"
import { Header } from "@page-object/header"

const header = new Header()
const team = new Team()
const teamsWidget = new TeamsWidget()
const build = new PokemonBuild("your-team")
const opponents = new Opponent()
const modal = new ImportModal()
const snackbar = new Snackbar()

const MIRAIDON_WITH_INVALID_MOVE = "Miraidon @ Choice Specs\nAbility: Hadron Engine\nLevel: 50\nEVs: 4 HP / 252 SpA / 252 Spe\nTimid Nature\n- Draco Meteor\n- Splash"
const FERROTHORN_WITH_TYRANITAR =
  "Ferrothorn @ Leftovers\nAbility: Iron Barbs\nLevel: 50\nEVs: 252 HP / 252 Def\nRelaxed Nature\n- Gyro Ball\n\nTyranitar @ Assault Vest\nAbility: Sand Stream\nLevel: 50\nEVs: 4 HP / 252 Atk\nAdamant Nature\n- Rock Slide"
const SCREENSHOT_TEAM = [
  "Charizard @ Charizardite Y\nAbility: Blaze\nEVs: 6 HP / 16 Def / 30 SpA / 14 Spe\nModest Nature\n- Heat Wave\n- Weather Ball\n- Solar Beam\n- Protect",
  "Sneasler @ White Herb\nAbility: Unburden\nEVs: 2 HP / 32 Atk / 32 Spe\nAdamant Nature\n- Fake Out\n- Close Combat\n- Dire Claw\n- Protect",
  "Milotic @ Leftovers\nAbility: Competitive\nEVs: 31 HP / 21 Def / 1 SpA / 12 SpD / 1 Spe\nBold Nature\n- Muddy Water\n- Coil\n- Hypnosis\n- Recover",
  "Garchomp @ Sitrus Berry\nAbility: Rough Skin\nEVs: 24 HP / 19 Atk / 1 SpD / 22 Spe\nAdamant Nature\n- Dragon Claw\n- Rock Slide\n- Earthquake\n- Protect",
  "Incineroar @ Chople Berry\nAbility: Intimidate\nEVs: 32 HP / 11 Def / 16 SpD / 7 Spe\nCareful Nature\n- Throat Chop\n- Parting Shot\n- Fake Out\n- Flare Blitz",
  "Venusaur @ Focus Sash\nAbility: Chlorophyll\nEVs: 2 HP / 32 SpA / 32 Spe\nModest Nature\n- Energy Ball\n- Sludge Bomb\n- Sleep Powder\n- Protect"
].join("\n\n")
const MIRAIDON_SMALL_SPREAD = "Miraidon @ Choice Specs\nAbility: Hadron Engine\nLevel: 50\nEVs: 4 HP / 20 SpA\nTimid Nature\n- Draco Meteor"

function openTeamImport() {
  return teamsWidget.openImportModal()
}

describe("A Pokémon and a team", () => {
  beforeEach(() => {
    header.openTeamVsMany()
  })

  it("Should replace the Pokémon on edit and show the snackbar", () => {
    team.selectPokemon("Charizard")

    build.importPokemon(poke["chi-yu"])

    build.nameIs("Chi-Yu")
    build.abilityIs("Beads of Ruin")
    build.attackIs(1, "Overheat")
    snackbar.messageIs("Pokémon imported")
  })

  smoke("Should fill the team with the name of the paste and activate it", () => {
    teamsWidget.importPokepaste(poke["default-team"])

    teamsWidget.activeTeamNameIs("Team 2")
    team.teamSizeIs(2)
    team.tabIsActive("Miraidon")
    build.nameIs("Miraidon")
  })

  it("Should add the cards when the opponents are imported", () => {
    opponents.deleteAll()
    opponents.empty()

    opponents.importPokemon(poke["chi-yu"])

    opponents.exists("Chi-Yu")
  })
})

describe("Validation", () => {
  beforeEach(() => {
    header.openTeamVsMany()
    openTeamImport()
  })

  it("Should disable the Import button while the textarea is empty", () => {
    modal.confirmIsDisabled()

    modal.typePaste("Miraidon")

    modal.confirmIsEnabled()
  })

  it("Should keep the modal open naming the Pokémon that the calc does not know", () => {
    modal.typePaste("Missingno @ Leftovers\n- Tackle\n\nPikachuu @ Light Ball\n- Thunderbolt")

    modal.confirm()

    modal.errorIs("Unknown Pokémon: Missingno, Pikachuu")
    modal.isOpen()
  })

  it("Should keep the modal open naming the names that are not written exactly", () => {
    modal.typePaste("Lucario @ LucarioniteZ\nAbility: Inner Focus\nLevel: 50\nEVs: 252 Atk / 4 SpD / 252 Spe\nJolly Nature\n- Close Combat\n- ExtremeSpeed")
    modal.useEvMode()

    modal.confirm()

    modal.errorIs('Unknown names — Lucario: item "LucarioniteZ", move "ExtremeSpeed"')
    modal.isOpen()
  })

  it("Should import the names written in another case with the names of the calc", () => {
    modal.typePaste("Lucario @ Lucarionite Z\nAbility: inner focus\nLevel: 50\nEVs: 252 Atk / 4 SpD / 252 Spe\njolly Nature\n- close combat\n- extreme speed\n- meteor mash\n- protect")
    modal.useEvMode()

    modal.confirm()

    team.tabIsActive("Lucario")
    build.itemIs("Lucarionite Z")
    build.abilityIs("Inner Focus")
    build.natureIs("Jolly")
    build.attackIs(1, "Close Combat")
    build.attackIs(2, "Extreme Speed")
    build.attackIs(3, "Meteor Mash")
    build.attackIs(4, "Protect")
  })

  it("Should show the invalid SPs error", () => {
    modal.typePaste("Miraidon @ Choice Specs\nAbility: Hadron Engine\nLevel: 50\nEVs: 999 HP / 999 Atk\nTimid Nature\n- Draco Meteor")
    modal.useSpMode()

    modal.confirm()

    modal.errorIs("Invalid SPs")
    modal.isOpen()
  })

  it("Should remove the moves that the Pokémon does not learn informing by the snackbar", () => {
    modal.typePaste(MIRAIDON_WITH_INVALID_MOVE)
    modal.useEvMode()

    modal.confirm()

    snackbar.messageIs("Some moves are not learned by the Pokémon and were removed")
    team.tabIsActive("Miraidon")
    build.attackIs(1, "Draco Meteor")
    build.attackIs(2, "")
  })
})

describe("Pokémon outside the current mode", () => {
  beforeEach(() => {
    header.selectChampionsMode()
    header.openTeamVsMany()
    openTeamImport()
  })

  it("Should import every Pokémon of the paste as it is", () => {
    modal.typePaste(FERROTHORN_WITH_TYRANITAR)
    modal.useEvMode()

    modal.confirm()

    snackbar.messageIs("Pokémon imported")
    team.teamSizeIs(2)
    team.tabIsActive("Ferrothorn")
  })
})

describe("The add tab afterwards", () => {
  beforeEach(() => {
    header.openTeamVsMany()
  })

  it("Should keep the add tab when the paste has less than 6 Pokémon", () => {
    teamsWidget.importPokepaste(poke["pokepaste-forms-4"])

    teamsWidget.selectTeam("Team 2")

    team.addPokemonAvailable()
  })

  it("Should hide the add tab when the paste has 6 Pokémon", () => {
    teamsWidget.importPokepaste(poke["pokepaste"])

    teamsWidget.selectTeam("Team 2")

    team.addPokemonUnavailable()
  })

  it("Should complete the team when a single Pokémon is imported over five", () => {
    teamsWidget.importPokepaste(poke["pokepaste-forms-5"])
    teamsWidget.selectTeam("Team 2")

    team.clickOnAdd()
    team.importPokemon(poke["chi-yu"])

    team.addPokemonUnavailable()
    team.selectPokemon("Chi-Yu")
  })
})

describe("Best move by target afterwards", () => {
  it("Should reactivate the best move of every target when a new opponent is imported", () => {
    header.openManyVsTeam()
    opponents.deleteAll()
    opponents.importPokemon(poke["tyranitar"])

    opponents.get("Tyranitar").descriptionContains("Stone Edge")

    opponents.selectAttacker("Tyranitar").selectAttackFour()

    opponents.get("Tyranitar").descriptionContains("Knock Off")

    opponents.importPokemon(poke["flutter-mane"])

    opponents.get("Tyranitar").descriptionContains("Stone Edge")
    opponents.get("Flutter Mane").descriptionContains("Power Gem")
  })
})

describe("SP toggle of the modal", () => {
  beforeEach(() => {
    header.openTeamVsMany()
    team.selectPokemon("Charizard")
  })

  it("Should read the same paste as EVs or as SPs", () => {
    build.importPokemon(MIRAIDON_SMALL_SPREAD, false)

    build.spsIs(28, 0, 0, 156, 0, 0)

    build.importPokemon(MIRAIDON_SMALL_SPREAD, true)

    build.spsIs(4, 0, 0, 20, 0, 0)
  })
})

describe("Team screenshot", () => {
  beforeEach(() => {
    header.openTeamVsMany()
  })

  it("Should read the Moves & More and Stats screenshots into the paste and import it with SPs", () => {
    openTeamImport().chooseImages("src/app/assets/media/import/example-moves.webp", "src/app/assets/media/import/example-stats.webp").pasteIs(SCREENSHOT_TEAM).imagePreviewsAre(2).confirm()

    modal.isClosed()
    team.teamSizeIs(6)
    team.tabIsActive("Charizard")
    build.nameIs("Charizard")
    build.spsIs(44, 0, 124, 236, 0, 108)
  })

  it("Should read a screenshot pasted as soon as the window opens", () => {
    const teamWithoutSps = SCREENSHOT_TEAM.split("\n")
      .filter(line => !line.startsWith("EVs:") && !line.endsWith(" Nature"))
      .join("\n")

    openTeamImport().pasteImageOnWindow("src/app/assets/media/import/example-moves.webp").pasteIs(teamWithoutSps).imagePreviewsAre(1).confirmIsEnabled()
  })

  it("Should not import the previous team when the next screenshot is refused", () => {
    openTeamImport().chooseImages("src/app/assets/media/import/example-moves.webp", "src/app/assets/media/import/example-stats.webp").pasteIs(SCREENSHOT_TEAM)

    modal.chooseImages("cypress/fixtures/small-team.webp")

    modal.imageErrorIs("This image is too small to read.").pasteIs("").confirmIsDisabled()
  })

  it("Should read the screenshots of a post link given in Replica Team and import them with SPs", () => {
    openTeamImport()
      .postHasImages("Huyubare_Poke", "2134676077519773955", ["/assets/media/import/example-moves.webp", "/assets/media/import/example-stats.webp"])
      .readPostLink("https://x.com/Huyubare_Poke/status/2134676077519773955")
      .pasteIs(SCREENSHOT_TEAM)
      .confirm()

    modal.isClosed()
    team.teamSizeIs(6)
    team.tabIsActive("Charizard")
    build.nameIs("Charizard")
    build.spsIs(44, 0, 124, 236, 0, 108)
  })
})
