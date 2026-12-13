import { registerUiTexts } from "@app/i18n/ui-text"
import { UI_TEXTS as UI_ES } from "@app/i18n/es/ui"
import { Team } from "@multicalc/model"
import { opponentSourceOptions } from "@pages/multi-calc/opponent-source-options"
import { META_SOURCE, MY_LIST_SOURCE } from "@store/calc-store"

describe("opponentSourceOptions", () => {
  beforeAll(() => registerUiTexts("es", UI_ES))

  it("should translate the fixed options and the default team names, keeping the names typed by the user", () => {
    const teams = [new Team("team-1", true, "Team 1", []), new Team("team-2", false, "Rain", []), new Team("team-3", false, "Sun [old]", [])]

    const options = opponentSourceOptions(teams, "es")

    expect(options).toEqual([
      { key: "Mi Lista", value: MY_LIST_SOURCE },
      { key: "Meta", value: META_SOURCE },
      { key: "Equipo 1", value: "team-1" },
      { key: "Rain", value: "team-2" },
      { key: "Sun [old]", value: "team-3" }
    ])
  })
})
