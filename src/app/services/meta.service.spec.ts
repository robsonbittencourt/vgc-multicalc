import { PLATFORM_ID, provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { MetaService } from "@app/services/meta.service"
import { EMBEDDED_META } from "@data/embedded-meta"
import { applyMeta, currentMeta } from "@data/meta"

const published = {
  ...EMBEDDED_META,
  generatedAt: "2026-12-27",
  usage: ["Garchomp", "Incineroar"],
  sets: { Garchomp: { ability: "Rough Skin", nature: "Jolly", teraType: "Fire", sps: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, moves: ["Dragon Claw"], items: ["Choice Scarf"] } },
  metaMoves: { Garchomp: { moves: ["Dragon Claw"], items: ["Choice Scarf"] } }
}

describe("MetaService", () => {
  let service: MetaService
  let fetchMock: ReturnType<typeof vi.fn>

  function setUp(platform = "browser") {
    TestBed.resetTestingModule()
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), { provide: PLATFORM_ID, useValue: platform }] })
    service = TestBed.inject(MetaService)
  }

  function respond(body: unknown, status = 200) {
    fetchMock.mockResolvedValue(new Response(typeof body === "string" ? body : JSON.stringify(body), { status }))
  }

  beforeEach(() => {
    fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)
    setUp()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    applyMeta(EMBEDDED_META)
  })

  it("should start with the embedded meta", () => {
    expect(service.meta()).toBe(EMBEDDED_META)
    expect(service.movesets()["Garchomp"].items[0]).not.toBe("Choice Scarf")
  })

  it("should use the published meta when it arrives", async () => {
    respond(published)
    service.movesets()

    await service.load()

    expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/api/meta/m-d.json")
    expect(service.meta()).toEqual(published)
    expect(currentMeta()).toEqual(published)
    expect(service.movesets()["Garchomp"]).toEqual(published.sets.Garchomp)
    expect(service.pokemonMoveset("Garchomp")!.metaMoves).toEqual(["Dragon Claw"])
  })

  it("should keep the embedded meta when the request is refused", async () => {
    respond(published, 404)

    await service.load()

    expect(service.meta()).toBe(EMBEDDED_META)
  })

  it("should keep the embedded meta when the network fails", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"))

    await service.load()

    expect(service.meta()).toBe(EMBEDDED_META)
  })

  it("should keep the embedded meta when the answer is not a meta", async () => {
    respond("<html></html>")

    await service.load()

    expect(service.meta()).toBe(EMBEDDED_META)
  })

  it("should keep the embedded meta when the published one is from another regulation", async () => {
    respond({ ...published, regulation: "M-C" })

    await service.load()

    expect(service.meta()).toBe(EMBEDDED_META)
  })

  it("should not request the meta on the server", async () => {
    setUp("server")

    await service.load()

    expect(fetchMock).not.toHaveBeenCalled()
  })
})
