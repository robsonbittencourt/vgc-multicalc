import { Location } from "@angular/common"
import { Component, provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { provideRouter, Router } from "@angular/router"
import { LanguageUrlService } from "@app/services/language-url.service"
import { LanguageStore } from "@store/language-store"

@Component({ template: "" })
class ScreenComponent {}

describe("LanguageUrlService", () => {
  let service: LanguageUrlService
  let store: LanguageStore
  let router: Router

  beforeEach(() => {
    localStorage.clear()
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideRouter([{ path: "**", component: ScreenComponent }])] })
    service = TestBed.inject(LanguageUrlService)
    store = TestBed.inject(LanguageStore)
    router = TestBed.inject(Router)
  })

  afterEach(() => localStorage.clear())

  it("should link to the pages in the current language", async () => {
    const english = service.link("/teams")

    await store.updateLanguage("ja")

    expect([english, service.link("/teams")]).toEqual(["/teams", "/ja/teams"])
  })

  it("should follow the language of the url", async () => {
    await router.navigateByUrl("/fr/speed-calc")
    const french = service.urlLanguage()

    await router.navigateByUrl("/speed-calc")

    expect([french, service.urlLanguage()]).toEqual(["fr", "en"])
  })

  it("should give the address of the current page in other languages", async () => {
    await router.navigateByUrl("/es/teams?event=Worlds")

    expect([service.href("de"), service.href("en")]).toEqual(["/de/teams?event=Worlds", "/teams?event=Worlds"])
  })

  it("should not give an address in other languages to a shared paste", async () => {
    await router.navigateByUrl("/paste/a1B2c3")

    expect(service.href("de")).toBeNull()
  })

  it("should replace the url with the same page in the chosen language keeping the history state", async () => {
    await router.navigateByUrl("/teams?event=Worlds", { state: { vgcPhantom: true } })
    const navigate = vi.spyOn(router, "navigateByUrl")

    await service.changeLanguage("it")

    expect([store.language(), router.url]).toEqual(["it", "/it/teams?event=Worlds"])
    expect(navigate).toHaveBeenCalledWith("/it/teams?event=Worlds", { replaceUrl: true, state: expect.objectContaining({ vgcPhantom: true }) })
    expect(TestBed.inject(Location).getState()).toEqual(expect.objectContaining({ vgcPhantom: true }))
  })

  it("should go back to the url without a prefix when English is chosen", async () => {
    await store.updateLanguage("ko")
    await router.navigateByUrl("/ko/type-calc")

    await service.changeLanguage("en")

    expect([store.language(), router.url]).toEqual(["en", "/type-calc"])
  })

  it("should change the language of a shared paste without changing its url", async () => {
    await router.navigateByUrl("/paste/a1B2c3")

    await service.changeLanguage("es")

    expect([store.language(), router.url]).toEqual(["es", "/paste/a1B2c3"])
  })

  it("should only follow the last language chosen", async () => {
    await router.navigateByUrl("/speed-calc")

    await Promise.all([service.changeLanguage("zh-Hans"), service.changeLanguage("en")])

    expect([store.language(), router.url]).toEqual(["en", "/speed-calc"])
  })
})
