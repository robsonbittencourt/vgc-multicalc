import { spreadText } from "@shared/paste-card/paste-card"
import { registerUiTexts, translateTo } from "@app/i18n/ui-text"
import { UI_TEXTS as UI_ES } from "@app/i18n/es/ui"

describe("spreadText", () => {
  it("should name the stats of the spread in the language of the site", () => {
    registerUiTexts("es", UI_ES)
    const spread = [
      { points: 32, stat: "HP" },
      { points: 2, stat: "SpA" },
      { points: 16, stat: "Spe" }
    ]

    const text = spreadText(spread, translateTo("es"))

    expect(text).toBe("32 PS / 2 AtEsp / 16 Vel")
  })
})
