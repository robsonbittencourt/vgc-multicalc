import { goToTeamVsManyMobile, MOBILE_SUITE } from "@cy-support/setup"
import { HeaderMobile } from "@page-object/header-mobile"
import { TeamListPage } from "@page-object/team-list-page"

const headerMobile = new HeaderMobile()
const teamList = new TeamListPage()

const INCINEROAR = "Incineroar @ Sitrus Berry\nAbility: Intimidate\nLevel: 50\nEVs: 32 HP / 2 Def / 32 SpD\nCareful Nature\n- Fake Out\n- Knock Off\n- Flare Blitz\n- Parting Shot"

describe("Generate a team list on mobile", MOBILE_SUITE, () => {
  beforeEach(() => {
    goToTeamVsManyMobile()
    headerMobile.openTeamList()
  })

  it("Should generate the PDF from the menu", () => {
    teamList.isOpen().fillField("Player ID", "1123581").typeText(INCINEROAR).generate()

    teamList.pdfWasDownloaded("1123581.pdf")
  })
})
