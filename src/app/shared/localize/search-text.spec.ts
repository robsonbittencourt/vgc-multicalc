import { searchText } from "@shared/localize/search-text"

describe("searchText", () => {
  it("should match a name typed in hiragana with its katakana spelling", () => {
    const typed = searchText("りざーどん")

    expect(typed).toBe(searchText("リザードン"))
  })

  it("should match full-width letters and digits with the ones typed on a keyboard", () => {
    const official = searchText("１０まんボルト ポリゴンＺ")

    expect(official).toBe(searchText("10まんぼると ぽりごんz"))
  })

  it("should ignore the case of Latin names", () => {
    const typed = searchText("Trick Room")

    expect(typed).toBe("trick room")
  })

  it("should match accented Latin names typed without the accents", () => {
    const typed = ["electrico", "eclair", "uberreste"].map(searchText)

    expect(typed).toEqual(["Eléctrico", "Éclair", "Überreste"].map(searchText))
  })

  it("should match the typographic apostrophe with the ones typed on a keyboard", () => {
    const typed = ["attacco d'ala", "attacco d‘ala", "attacco d`ala", "attacco d´ala"].map(searchText)

    expect(typed).toEqual(Array(4).fill(searchText("Attacco d’Ala")))
  })

  it("should match the French ligature typed as two letters", () => {
    const typed = ["voeu", "oeil compose"].map(searchText)

    expect(typed).toEqual(["Vœu", "Œil Composé"].map(searchText))
  })

  it("should match the German sharp s typed as two letters", () => {
    const typed = searchText("windstoss")

    expect(typed).toBe(searchText("Windstoß"))
  })

  it("should match the Chinese middle dot with the Japanese one", () => {
    const typed = searchText("卡璞·鸣鸣")

    expect(typed).toBe(searchText("卡璞・鸣鸣"))
  })

  it("should keep the voiced marks of Japanese names", () => {
    const voiced = searchText("ガブリアス")

    expect(voiced).not.toBe(searchText("カフリアス"))
    expect(voiced).toBe("ガブリアス")
  })
})
