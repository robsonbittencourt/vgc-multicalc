import { hasLanguagePath, languagePath, languagePrefix, splitLanguagePath, URL_LANGUAGES } from "@app/i18n/language-path"
import { LANGUAGE_OPTIONS } from "@store/language-store"

describe("language path", () => {
  it("should have a url for every language of the menu besides English", () => {
    const menuLanguages = LANGUAGE_OPTIONS.map(option => option.value).filter(language => language !== "en")

    expect([...URL_LANGUAGES].sort()).toEqual(menuLanguages.sort())
  })

  it("should use lowercase prefixes and none for English", () => {
    expect([languagePrefix("en"), languagePrefix("zh-Hant"), languagePrefix("pt-BR")]).toEqual(["", "/zh-hant", "/pt-br"])
  })

  it("should split the language from the rest of the url", () => {
    const urls = ["/ja/speed-calc", "/es", "/pt-br?reg=M-D", "/es-419/teams?event=Worlds#top"].map(url => splitLanguagePath(url))

    expect(urls).toEqual([
      { language: "ja", path: "/speed-calc" },
      { language: "es", path: "/" },
      { language: "pt-BR", path: "/?reg=M-D" },
      { language: "es-419", path: "/teams?event=Worlds#top" }
    ])
  })

  it("should treat a url without a known language as English", () => {
    const urls = ["/", "/speed-calc", "/essays", "/zh-Hans/teams"].map(url => splitLanguagePath(url))

    expect(urls).toEqual(["/", "/speed-calc", "/essays", "/zh-Hans/teams"].map(path => ({ language: "en", path })))
  })

  it("should build the path of a page in a language", () => {
    const paths = ["/", "/speed-calc", "paste", "/?reg=M-D"].map(path => languagePath(path, "zh-Hans"))

    expect(paths).toEqual(["/zh-hans", "/zh-hans/speed-calc", "/zh-hans/paste", "/zh-hans?reg=M-D"])
  })

  it("should keep the path untouched in English", () => {
    expect([languagePath("/", "en"), languagePath("paste", "en")]).toEqual(["/", "paste"])
  })

  it("should keep the shared pastes and calcs out of the language urls", () => {
    const results = ["/paste/a1B2c3", "/data/f9e8d7", "/paste", "/paste?x=1", "/teams?paste=a1B2c3"].map(path => hasLanguagePath(path))

    expect(results).toEqual([false, false, true, true, true])
  })
})
