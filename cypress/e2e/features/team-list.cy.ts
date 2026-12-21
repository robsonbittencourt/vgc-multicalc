import { CreatePaste } from "@page-object/create-paste"
import { Header } from "@page-object/header"
import { Team } from "@page-object/team"
import { TeamListPage } from "@page-object/team-list-page"
import { TeamListPdf } from "@page-object/team-list-pdf"
import { TeamsWidget } from "@page-object/teams-widget"

const header = new Header()
const teamsWidget = new TeamsWidget()
const createPaste = new CreatePaste()
const teamList = new TeamListPage()
const team = new Team()

const INCINEROAR = "Incineroar @ Sitrus Berry\nAbility: Intimidate\nLevel: 50\nEVs: 32 HP / 2 Def / 32 SpD\nCareful Nature\n- Fake Out\n- Knock Off\n- Flare Blitz\n- Parting Shot"
const GARCHOMP_MEGA = "Garchomp-Mega @ Garchompite\nAbility: Rough Skin\nLevel: 50\nEVs: 2 HP / 32 Atk / 32 Spe\nJolly Nature\n- Earthquake\n- Dragon Claw\n- Rock Slide\n- Protect"

describe("Generate a team list from Showdown text", () => {
  beforeEach(() => {
    header.openTeamList()
    teamList.isOpen()
  })

  it("Should generate the PDF named after the player ID", () => {
    teamList.generateIsDisabled().fillField("Player ID", "4815162").typeText(INCINEROAR).generate()

    teamList.pdfWasDownloaded("4815162.pdf")
  })

  it("Should generate only the staff page", () => {
    teamList.fillField("Player ID", "2718281").selectPages("Staff").typeText(INCINEROAR).generate()

    teamList.pdfWasDownloaded("2718281-staff.pdf")
  })

  it("Should fill the battle team name with the name of the team in the text", () => {
    teamList.typeText(`=== [gen9] Sun Room ===\n\n${INCINEROAR}`).generate()

    teamList.fieldIs("Battle Team Number / Name", "Sun Room").pdfWasDownloaded("Sun Room.pdf")
  })

  it("Should keep the battle team name typed by the player", () => {
    teamList.fillField("Battle Team Number / Name", "Trick Room").fillField("Player ID", "3141592").typeText(`=== [gen9] Sun Room ===\n\n${INCINEROAR}`).generate()

    teamList.fieldIs("Battle Team Number / Name", "Trick Room").pdfWasDownloaded("3141592.pdf")
  })

  it("Should read EVs when the EV unit is selected", () => {
    teamList.useEvs().fillField("Player ID", "1618033").typeText(INCINEROAR.replace("32 HP / 2 Def / 32 SpD", "252 HP / 12 Def / 252 SpD")).generate()

    teamList.pdfWasDownloaded("1618033.pdf")
  })

  it("Should tell when the spreads are invalid", () => {
    teamList.typeText(INCINEROAR.replace("32 HP / 2 Def / 32 SpD", "252 HP / 12 Def / 252 SpD")).generate()

    teamList.errorIs("Invalid SPs. Check the spreads and the SP/EV option.")
  })

  it("Should tell when the text has more than 6 Pokémon", () => {
    teamList.typeText(Array.from({ length: 7 }, () => INCINEROAR).join("\n\n")).generate()

    teamList.errorIs("A team list has at most 6 Pokémon.")
  })

  it("Should tell when a Pokémon is unknown", () => {
    teamList.typeText("Missingno @ Leftovers\n- Tackle").generate()

    teamList.errorIs("Unknown Pokémon: Missingno. Check the names.")
  })
})

describe("Generate a team list from a link", () => {
  it("Should read a PokePaste link", () => {
    cy.intercept("GET", "https://pokepast.es/a1b2c3d4e5f6/json", { body: { title: "Rain", paste: INCINEROAR } })
    header.openTeamList()

    teamList.fillField("Player ID", "1414213").typeText("https://pokepast.es/a1b2c3d4e5f6").generate()

    teamList.fieldIs("Battle Team Number / Name", "Rain").pdfWasDownloaded("1414213.pdf")
  })

  it("Should read a VGC Multi Calc paste link", () => {
    header.openCreatePaste()
    createPaste.typeName("Sun Room").typeText(INCINEROAR).create()

    createPaste.linkId().then(id => {
      header.openTeamList()

      teamList
        .fillField("Player ID", "1732050")
        .typeText(`${Cypress.config("baseUrl")}/paste/${id}`)
        .generate()
    })

    teamList.fieldIs("Battle Team Number / Name", "Sun Room").pdfWasDownloaded("1732050.pdf")
  })

  it("Should ask for the Showdown text when the paste has a password", () => {
    header.openCreatePaste()
    createPaste.typeText(INCINEROAR).protectWith("pika").create()

    createPaste.linkId().then(id => {
      header.openTeamList()

      teamList.typeText(`${Cypress.config("baseUrl")}/paste/${id}`).generate()
    })

    teamList.errorIs("This paste has a password. Paste the Showdown text instead.")
  })

  it("Should tell when the paste does not exist", () => {
    header.openTeamList()

    teamList.typeText(`${Cypress.config("baseUrl")}/paste/AAAAAAAAAA`).generate()

    teamList.errorIs("Paste not found. Check the link.")
  })
})

describe("Player data shared with the Team List modal", () => {
  it("Should show in the modal the player data filled in the page", () => {
    header.openTeamList()
    teamList.fillField("Player Name", "Robson").fillField("Player ID", "2236067").typeDateOfBirth("15062001").typeText(INCINEROAR).generate()
    teamList.pdfWasDownloaded("2236067.pdf")

    header.openTeamVsMany()
    const modal = teamsWidget.openTeamList()

    modal.fieldIs("Player Name", "Robson").fieldIs("Player ID", "2236067").dateOfBirthIs("15/06/2001")
  })

  it("Should show in the page the player data exported from the modal", () => {
    header.openTeamVsMany()
    const modal = teamsWidget.openTeamList()
    modal.fillField("Player Name", "Robson").fillField("Player ID", "2645751").export()
    modal.isClosed()

    header.openTeamList()

    teamList.fieldIs("Player Name", "Robson").fieldIs("Player ID", "2645751")
  })
})

describe("Mega Pokémon in the team list", () => {
  it("Should print the base form with the ability of its default set when the mega was picked in the search", () => {
    header.openTeamVsMany()
    teamsWidget.delete("Team 1")
    team.add("Garchomp-Mega")

    teamsWidget.openTeamList().fillField("Player ID", "5772156").export()

    new TeamListPdf("5772156.pdf").contains("Garchomp", "Rough Skin").doesNotContain("Garchomp-Mega", "Sand Force", "Sand Veil")
  })

  it("Should print the base form ability declared in the text", () => {
    header.openTeamList()

    teamList.fillField("Player ID", "6931471").typeText(GARCHOMP_MEGA).generate()

    new TeamListPdf("6931471.pdf").contains("Garchomp", "Rough Skin").doesNotContain("Garchomp-Mega", "Sand Force", "Sand Veil")
  })
})
