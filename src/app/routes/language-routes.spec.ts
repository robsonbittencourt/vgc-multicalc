import { Location } from "@angular/common"
import { Component, provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { provideRouter, RouteReuseStrategy, Router, Routes } from "@angular/router"
import { RouterTestingHarness } from "@angular/router/testing"
import { languageGuard, rootLanguageGuard } from "@app/routes/language.guard"
import { LanguageRouteReuseStrategy } from "@app/routes/language-route-reuse-strategy"
import { LanguageStore } from "@store/language-store"

@Component({ template: "speed" })
class SpeedComponent {}

@Component({ template: "type" })
class TypeComponent {}

@Component({ template: "paste" })
class PasteComponent {}

@Component({ template: "missing" })
class MissingComponent {}

const pages: Routes = [
  { path: "speed-calc", loadComponent: () => Promise.resolve(SpeedComponent) },
  { path: "type-calc", loadComponent: () => Promise.resolve(TypeComponent) }
]

const routes: Routes = [
  { path: "ja", data: { languageRoot: true, language: "ja" }, canActivate: [languageGuard], children: pages },
  { path: "de", data: { languageRoot: true, language: "de" }, canActivate: [languageGuard], children: pages },
  { path: "", data: { languageRoot: true }, canActivateChild: [rootLanguageGuard], children: [...pages, { path: "paste/:id", component: PasteComponent }] },
  { path: "404", component: MissingComponent },
  { path: "**", component: MissingComponent }
]

describe("language routes", () => {
  let harness: RouterTestingHarness
  let store: LanguageStore

  beforeEach(async () => {
    localStorage.clear()
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter(routes), { provide: RouteReuseStrategy, useClass: LanguageRouteReuseStrategy }]
    })
    store = TestBed.inject(LanguageStore)
    harness = await RouterTestingHarness.create()
  })

  afterEach(() => localStorage.clear())

  it("should open the page in the language of the url and store it", async () => {
    await harness.navigateByUrl("/ja/speed-calc")

    expect(store.language()).toBe("ja")
    expect(JSON.parse(localStorage.getItem("userData")!)).toEqual({ language: "ja" })
  })

  it("should prefer the language of the url over the stored one", async () => {
    localStorage.setItem("userData", JSON.stringify({ language: "it" }))

    await harness.navigateByUrl("/de/speed-calc")

    expect(store.language()).toBe("de")
  })

  it("should keep the same screen when only the language changes", async () => {
    const english = await harness.navigateByUrl("/speed-calc")
    const japanese = await harness.navigateByUrl("/ja/speed-calc")
    const german = await harness.navigateByUrl("/de/speed-calc")

    expect([japanese, german]).toEqual([english, english])
    expect(japanese).toBe(english)
    expect(german).toBe(english)
  })

  it("should open a new screen when the page changes", async () => {
    await harness.navigateByUrl("/ja/speed-calc")

    const type = await harness.navigateByUrl("/ja/type-calc")
    const missing = await harness.navigateByUrl("/404")

    expect(type).toBeInstanceOf(TypeComponent)
    expect(missing).toBeInstanceOf(MissingComponent)
  })

  it("should keep the chosen language when going back to a page opened in another one", async () => {
    const router = TestBed.inject(Router)
    const location = TestBed.inject(Location)
    router.setUpLocationChangeListener()
    await harness.navigateByUrl("/ja/speed-calc")
    location.replaceState("/ja/speed-calc", "", { vgcPhantom: true })
    await harness.navigateByUrl("/de/type-calc")

    location.back()

    await vi.waitFor(() => expect(router.url).toBe("/de/speed-calc"), { timeout: 5000 })
    expect(store.language()).toBe("de")
    expect(location.getState()).toEqual(expect.objectContaining({ vgcPhantom: true }))
  })

  it("should keep the chosen language when going back to a page opened in English", async () => {
    const router = TestBed.inject(Router)
    router.setUpLocationChangeListener()
    await harness.navigateByUrl("/speed-calc")
    await harness.navigateByUrl("/de/type-calc")

    TestBed.inject(Location).back()

    await vi.waitFor(() => expect(router.url).toBe("/de/speed-calc"), { timeout: 5000 })
    expect(store.language()).toBe("de")
  })

  it("should keep the language chosen in a paste when going back to a page opened in English", async () => {
    const router = TestBed.inject(Router)
    router.setUpLocationChangeListener()
    await harness.navigateByUrl("/speed-calc")
    await harness.navigateByUrl("/paste/abc")
    await store.updateLanguage("de")

    TestBed.inject(Location).back()

    await vi.waitFor(() => expect(router.url).toBe("/de/speed-calc"), { timeout: 5000 })
  })

  it("should go back to a paste without adding the language to its url", async () => {
    const router = TestBed.inject(Router)
    router.setUpLocationChangeListener()
    await harness.navigateByUrl("/paste/abc")
    await harness.navigateByUrl("/de/type-calc")

    TestBed.inject(Location).back()

    await vi.waitFor(() => expect(router.url).toBe("/paste/abc"), { timeout: 5000 })
    expect(store.language()).toBe("de")
  })

  it("should open a page without language in the url in the stored language without redirecting", async () => {
    await store.updateLanguage("de")

    await harness.navigateByUrl("/speed-calc")

    expect(TestBed.inject(Router).url).toBe("/speed-calc")
    expect(store.language()).toBe("de")
  })
})
