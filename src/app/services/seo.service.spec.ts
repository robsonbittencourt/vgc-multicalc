import { ApplicationRef, Component, provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { provideRouter, Router } from "@angular/router"
import { PageSeo, SeoService, usePageSeo } from "@app/services/seo.service"
import { LanguageUrlService } from "@app/services/language-url.service"

@Component({ template: "" })
class ScreenComponent {}

const SPEED: PageSeo = {
  path: "/speed-calc",
  title: "Speed Calculator",
  description: "How to Use",
  breadcrumb: { label: "Speed Calculator", path: "/speed-calc" }
}

describe("SeoService", () => {
  const meta = (selector: string) => document.querySelector(`meta[${selector}]`)?.getAttribute("content")
  const canonical = () => document.querySelector('link[rel="canonical"]')?.getAttribute("href")
  const alternates = () => Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(link => [link.getAttribute("hreflang"), link.getAttribute("href")]))
  const breadcrumb = () => JSON.parse(document.getElementById("breadcrumb")!.textContent!).itemListElement.map(({ name, item }: { name: string; item: string }) => [name, item])

  beforeEach(() => {
    localStorage.clear()
    document.head.querySelectorAll('meta, link[rel="canonical"], link[rel="alternate"], #breadcrumb').forEach(element => element.remove())
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideRouter([{ path: "**", component: ScreenComponent }])] })
    TestBed.inject(LanguageUrlService)
  })

  afterEach(() => localStorage.clear())

  it("should describe the page in English at the root", () => {
    TestBed.inject(SeoService).update(SPEED)

    expect([document.title, meta('name="description"'), meta('property="og:title"'), meta('property="og:url"')]).toEqual(["Speed Calculator", "How to Use", "Speed Calculator", "https://vgcmulticalc.com/speed-calc/"])
    expect(canonical()).toBe("https://vgcmulticalc.com/speed-calc/")
    expect(breadcrumb()).toEqual([
      ["Home", "https://vgcmulticalc.com/"],
      ["Speed Calculator", "https://vgcmulticalc.com/speed-calc/"]
    ])
  })

  it("should list every language of the page with the codes search engines accept", () => {
    TestBed.inject(SeoService).update(SPEED)

    expect(alternates()).toEqual({
      en: "https://vgcmulticalc.com/speed-calc/",
      "x-default": "https://vgcmulticalc.com/speed-calc/",
      es: "https://vgcmulticalc.com/es/speed-calc/",
      "es-MX": "https://vgcmulticalc.com/es-419/speed-calc/",
      "es-AR": "https://vgcmulticalc.com/es-419/speed-calc/",
      "es-CL": "https://vgcmulticalc.com/es-419/speed-calc/",
      "es-CO": "https://vgcmulticalc.com/es-419/speed-calc/",
      "es-PE": "https://vgcmulticalc.com/es-419/speed-calc/",
      ja: "https://vgcmulticalc.com/ja/speed-calc/",
      fr: "https://vgcmulticalc.com/fr/speed-calc/",
      de: "https://vgcmulticalc.com/de/speed-calc/",
      it: "https://vgcmulticalc.com/it/speed-calc/",
      ko: "https://vgcmulticalc.com/ko/speed-calc/",
      "zh-Hans": "https://vgcmulticalc.com/zh-hans/speed-calc/",
      "zh-Hant": "https://vgcmulticalc.com/zh-hant/speed-calc/",
      "pt-BR": "https://vgcmulticalc.com/pt-br/speed-calc/"
    })
  })

  it("should point a duplicated page to the original and leave the languages to it", () => {
    const seo = TestBed.inject(SeoService)
    seo.update(SPEED)

    seo.update({ path: "/one-vs-one", title: "One vs One", description: "Teams", canonicalPath: "/" })

    expect([canonical(), meta('property="og:url"'), alternates()]).toEqual(["https://vgcmulticalc.com/", "https://vgcmulticalc.com/", {}])
  })

  it("should show the preview image of the screen in the language of the url", async () => {
    await TestBed.inject(Router).navigateByUrl("/pt-br/speed-calc")

    TestBed.inject(SeoService).update({ ...SPEED, image: "speed-calc" })

    const image = "https://vgcmulticalc.com/assets/media/og/v1/pt-BR/speed-calc.png"
    expect([meta('property="og:image"'), meta('name="twitter:image"')]).toEqual([image, image])
  })

  it("should show the home preview image on a page without its own", () => {
    TestBed.inject(SeoService).update(SPEED)

    const image = "https://vgcmulticalc.com/assets/media/og/v1/en/home.png"
    expect([meta('property="og:image"'), meta('name="twitter:image"')]).toEqual([image, image])
  })

  it("should follow the language of the site and of the url while the page is open", async () => {
    TestBed.runInInjectionContext(() => usePageSeo(() => SPEED))
    TestBed.inject(ApplicationRef).tick()

    await TestBed.inject(Router).navigateByUrl("/speed-calc")
    await TestBed.inject(LanguageUrlService).changeLanguage("es")
    TestBed.inject(ApplicationRef).tick()

    expect([document.title, meta('name="description"'), canonical()]).toEqual(["Calculadora de velocidad", "Cómo usar", "https://vgcmulticalc.com/es/speed-calc/"])
    expect(breadcrumb()).toEqual([
      ["Inicio", "https://vgcmulticalc.com/es/"],
      ["Calculadora de velocidad", "https://vgcmulticalc.com/es/speed-calc/"]
    ])
  })
})
