import { pokemonInputLabel } from "@store/utils/select-pokemon-label"
import { registerUiTexts } from "@app/i18n/ui-text"
import { UI_TEXTS as UI_ZH_HANS } from "@app/i18n/zh-Hans/ui"
import { NAMES as NAMES_ZH_HANS } from "@data/i18n/zh-Hans"
import { registerNames } from "@data/i18n/localized-names"

describe("pokemonInputLabel", () => {
  beforeAll(() => {
    registerUiTexts("zh-Hans", UI_ZH_HANS)
    registerNames("zh-Hans", NAMES_ZH_HANS)
  })

  it("should ask to select a Pokémon in the selected language while selecting", () => {
    const labels = [pokemonInputLabel("Charizard", true, "en"), pokemonInputLabel("Charizard", true, "zh-Hans")]

    expect(labels).toEqual(["Select a Pokémon", "选择宝可梦"])
  })

  it("should show the Pokémon name in the selected language when not selecting", () => {
    const labels = [pokemonInputLabel("Charizard-Mega-Y", false, "en"), pokemonInputLabel("Charizard-Mega-Y", false, "zh-Hans")]

    expect(labels).toEqual(["Charizard-Mega-Y", "喷火龙-超级-Ｙ"])
  })
})
