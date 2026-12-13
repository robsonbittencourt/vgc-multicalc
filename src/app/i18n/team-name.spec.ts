import { localizedTeamName } from "@app/i18n/team-name"
import { registerUiTexts } from "@app/i18n/ui-text"
import { UI_TEXTS as UI_ES } from "@app/i18n/es/ui"
import { UI_TEXTS as UI_PT_BR } from "@app/i18n/pt-BR/ui"

describe("localizedTeamName", () => {
  beforeAll(() => {
    registerUiTexts("es", UI_ES)
    registerUiTexts("pt-BR", UI_PT_BR)
  })

  it("should translate the default name of a team", () => {
    const names = [localizedTeamName("Team 3", "es"), localizedTeamName("Team 12", "pt-BR"), localizedTeamName("Team 3", "en")]

    expect(names).toEqual(["Equipo 3", "Time 12", "Team 3"])
  })

  it("should translate the default name of a paste without a name", () => {
    const names = [localizedTeamName("Pokémon team", "es"), localizedTeamName("Pokémon team", "en")]

    expect(names).toEqual(["Equipo Pokémon", "Pokémon team"])
  })

  it("should keep a name typed by the user that is also a text of the interface", () => {
    const names = [localizedTeamName("Team", "es"), localizedTeamName("Teams", "pt-BR"), localizedTeamName("Times", "pt-BR"), localizedTeamName("Rain", "es")]

    expect(names).toEqual(["Team", "Teams", "Times", "Rain"])
  })

  it("should keep the brackets typed by the user in every language", () => {
    const names = [localizedTeamName("Sun [old]", "en"), localizedTeamName("Sun [old]", "es")]

    expect(names).toEqual(["Sun [old]", "Sun [old]"])
  })

  it("should keep a typed name that only looks like the default one", () => {
    const names = [localizedTeamName("Team 3 Rain", "es"), localizedTeamName("33% Usage", "es"), localizedTeamName("", "es")]

    expect(names).toEqual(["Team 3 Rain", "33% Usage", ""])
  })
})
