import { dateFormatPlaceholder, detectDatePartOrder, maskDate, readTeamListPlayerInfo, saveTeamListPlayerInfo, TeamListPlayerInfo } from "@store/user-data/team-list-player-info"

describe("team-list-player-info", () => {
  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  describe("detectDatePartOrder", () => {
    it("should detect month first for American English", () => {
      const locale = "en-US"

      const order = detectDatePartOrder(locale)

      expect(order).toBe("mdy")
    })

    it("should detect day first for Brazilian Portuguese", () => {
      const locale = "pt-BR"

      const order = detectDatePartOrder(locale)

      expect(order).toBe("dmy")
    })

    it("should detect year first for Japanese", () => {
      const locale = "ja-JP"

      const order = detectDatePartOrder(locale)

      expect(order).toBe("ymd")
    })

    it("should use the browser language when no locale is given", () => {
      vi.spyOn(navigator, "language", "get").mockReturnValue("de-DE")

      const order = detectDatePartOrder()

      expect(order).toBe("dmy")
    })
  })

  describe("dateFormatPlaceholder", () => {
    it("should show day first for dmy", () => {
      expect(dateFormatPlaceholder("dmy")).toBe("DD/MM/YYYY")
    })

    it("should show year first for ymd", () => {
      expect(dateFormatPlaceholder("ymd")).toBe("YYYY/MM/DD")
    })

    it("should show month first for mdy", () => {
      expect(dateFormatPlaceholder("mdy")).toBe("MM/DD/YYYY")
    })
  })

  describe("maskDate", () => {
    it("should keep up to two digits without separators", () => {
      expect(maskDate("1a7")).toBe("17")
    })

    it("should add the first separator after two digits", () => {
      expect(maskDate("1703")).toBe("17/03")
    })

    it("should add both separators after four digits and drop extra digits", () => {
      expect(maskDate("17/03/1994123")).toBe("17/03/1994")
    })
  })

  describe("readTeamListPlayerInfo", () => {
    it("should use the defaults when nothing was saved", () => {
      const info = readTeamListPlayerInfo("dmy")

      expect(info).toEqual({
        playerName: "",
        ageDivision: "Masters",
        pageSelection: "Both",
        trainerName: "",
        playerId: "",
        battleTeamName: "",
        dateOfBirth: "",
        datePartOrder: "dmy",
        switchProfileName: "",
        supportId: ""
      })
    })

    it("should read the saved info with the given date order", () => {
      const saved: TeamListPlayerInfo = {
        playerName: "Robson",
        ageDivision: "Seniors",
        pageSelection: "OTS",
        trainerName: "Rob",
        playerId: "1234567",
        battleTeamName: "Rain",
        dateOfBirth: "03/17/1994",
        datePartOrder: "mdy",
        switchProfileName: "rluizv",
        supportId: "AB12CD"
      }
      saveTeamListPlayerInfo(saved)

      const info = readTeamListPlayerInfo("ymd")

      expect(info).toEqual({ ...saved, datePartOrder: "ymd" })
    })

    it("should prefer the given team name over the saved battle team name", () => {
      writeSavedInfo({ battleTeamName: "Rain" })

      const info = readTeamListPlayerInfo("mdy", "Sun")

      expect(info.battleTeamName).toBe("Sun")
    })
  })

  describe("saveTeamListPlayerInfo", () => {
    it("should keep the other user data", () => {
      localStorage.setItem("userData", JSON.stringify({ champions: { teams: [] } }))
      const info = readTeamListPlayerInfo("mdy", "Trick Room")

      saveTeamListPlayerInfo(info)

      expect(JSON.parse(localStorage.getItem("userData")!)).toEqual({ champions: { teams: [] }, teamListPlayerInfo: info })
    })
  })
})

function writeSavedInfo(info: Partial<TeamListPlayerInfo>) {
  localStorage.setItem("userData", JSON.stringify({ teamListPlayerInfo: info }))
}
