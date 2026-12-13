import { ENGLISH, registerUiTexts, translateTo, uiText } from "@app/i18n/ui-text"
import { UI_TEXTS as UI_ES } from "@app/i18n/es/ui"
import { UI_TEXTS as UI_JA } from "@app/i18n/ja/ui"

describe("uiText", () => {
  beforeAll(() => registerUiTexts("es", UI_ES))

  it("should keep the English text when the language is English", () => {
    const text = uiText("Remaining", "en")

    expect(text).toBe("Remaining")
  })

  it("should translate the text to the registered language", () => {
    const text = uiText("Remaining", "es")

    expect(text).toBe("Restantes")
  })

  it("should keep the English text when there is no translation", () => {
    const text = uiText("Not a known text", "es")

    expect(text).toBe("Not a known text")
  })

  it("should fill the placeholders with the given values", () => {
    const texts = [uiText("Outspeed {name}", "en", { name: "Dragonite" }), uiText("Outspeed {name}", "es", { name: "Dragonite" }), uiText("{count} immunities", "es", { count: 2 })]

    expect(texts).toEqual(["Outspeed Dragonite", "Superar a Dragonite", "2 inmunidades"])
  })

  it("should write the plural form of a text in the language and drop the plural mark in English", () => {
    const texts = [uiText("{count} super effective [plural]", "es", { count: 3 }), uiText("{count} super effective", "es", { count: 1 }), uiText("{count} super effective [plural]", "en", { count: 3 })]

    expect(texts).toEqual(["3 supereficaces", "1 supereficaz", "3 super effective"])
  })

  it("should translate a text by its context and drop the context mark in English", () => {
    const texts = [uiText("Status [move category]", "es"), uiText("Status", "es"), uiText("Status [move category]", "en")]

    expect(texts).toEqual(["De estado", "Estado", "Status"])
  })

  it("should translate the default team names", () => {
    const names = [uiText("Team 3", "es"), uiText("Team 3", "en"), uiText("Team Rocket", "es")]

    expect(names).toEqual(["Equipo 3", "Team 3", "Team Rocket"])
  })

  it("should translate the usage of a Speed", () => {
    const texts = [uiText("33% Usage", "es"), uiText("12.5% Usage", "es"), uiText("33% Usage", "en")]

    expect(texts).toEqual(["33% de Uso", "12.5% de Uso", "33% Usage"])
  })

  it("should translate the Choice Scarf usage of a Speed", () => {
    registerUiTexts("ja", UI_JA)

    const texts = [uiText("31% Scarf", "es"), uiText("12.5% Scarf", "ja"), uiText("31% Scarf", "en")]

    expect(texts).toEqual(["31% Pañuelo", "スカーフ12.5%", "31% Scarf"])
  })

  it("should translate the name of a Regulation", () => {
    const texts = [uiText("Regulation M-C", "es"), uiText("Regulation F", "es"), uiText("Regulation M-C", "en")]

    expect(texts).toEqual(["Reglamento M-C", "Reglamento F", "Regulation M-C"])
  })

  it("should translate the short name of a Regulation", () => {
    registerUiTexts("ja", UI_JA)

    const texts = [uiText("Reg M-D", "ja"), uiText("Reg M-C", "es"), uiText("Reg M-D", "en")]

    expect(texts).toEqual(["レギュM-D", "Reg M-C", "Reg M-D"])
  })

  it("should translate the image limit of the Feedback", () => {
    const texts = [uiText("Up to 3 images.", "es"), uiText("Up to 5 images.", "es"), uiText("Up to 3 images.", "en")]

    expect(texts).toEqual(["Hasta 3 imágenes.", "Hasta 5 imágenes.", "Up to 3 images."])
  })

  it("should not treat a text with values as a default team name", () => {
    const text = uiText("Team 3", "es", { number: 4 })

    expect(text).toBe("Team 3")
  })

  it("should keep a placeholder that has no value", () => {
    const text = uiText("Outspeed {name}", "en", { other: "Dragonite" })

    expect(text).toBe("Outspeed {name}")
  })
})

describe("translateTo", () => {
  beforeAll(() => registerUiTexts("es", UI_ES))

  it("should translate to the chosen language", () => {
    const translate = translateTo("es")

    expect(translate("Costs {cost}", { cost: "4 SPs" })).toBe("Cuesta 4 SPs")
  })

  it("should keep English with the default translator", () => {
    const text = ENGLISH("Costs {cost}", { cost: "4 SPs" })

    expect(text).toBe("Costs 4 SPs")
  })
})
