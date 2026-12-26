import { DOCUMENT, PLATFORM_ID, provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { AppUpdateService } from "@app/services/app-update.service"
import { SnackbarService } from "@app/services/snackbar.service"

const CURRENT_MAIN = "/main-CURRENT1.js"
const NEW_MAIN = "/main-NEWER222.js"

describe("AppUpdateService", () => {
  let fetchMock: ReturnType<typeof vi.fn>
  let matchMedia: ReturnType<typeof vi.fn>
  let windowListener: ReturnType<typeof vi.spyOn>
  let openWithAction: ReturnType<typeof vi.fn>
  let reload: ReturnType<typeof vi.fn<() => void>>
  let page: { visibilityState: string; location: { reload: () => void }; addEventListener: ReturnType<typeof vi.fn>; querySelector: ReturnType<typeof vi.fn> }

  function setUp({ installed = true, platform = "browser" } = {}) {
    matchMedia.mockReturnValue({ matches: installed })

    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), { provide: PLATFORM_ID, useValue: platform }, { provide: SnackbarService, useValue: { openWithAction } }]
    })

    TestBed.overrideProvider(DOCUMENT, { useValue: page })
    TestBed.inject(AppUpdateService).init()
  }

  function publish(main: string, status = 200) {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ hashTable: { [main]: "abc" } }), { status }))
  }

  async function resume() {
    page.addEventListener.mock.calls.filter(([type]) => type === "visibilitychange").forEach(([, listener]) => listener())
    await new Promise(resolve => setTimeout(resolve))
  }

  async function reconnect() {
    windowListener.mock.calls.filter(([type]: unknown[]) => type === "online").forEach(([, listener]: unknown[]) => (listener as () => void)())
    await new Promise(resolve => setTimeout(resolve))
  }

  beforeEach(() => {
    fetchMock = vi.fn()
    matchMedia = vi.fn()
    openWithAction = vi.fn()
    reload = vi.fn<() => void>()
    page = { visibilityState: "visible", location: { reload }, addEventListener: vi.fn(), querySelector: vi.fn().mockReturnValue({ src: `https://vgcmulticalc.com${CURRENT_MAIN}` }) }
    windowListener = vi.spyOn(window, "addEventListener").mockImplementation(() => undefined)
    vi.stubGlobal("fetch", fetchMock)
    vi.stubGlobal("matchMedia", matchMedia)
  })

  afterEach(() => {
    windowListener.mockRestore()
    vi.unstubAllGlobals()
  })

  it("should warn about the new version when the installed app is resumed on an old one", async () => {
    publish(NEW_MAIN)
    setUp()

    await resume()

    expect(matchMedia).toHaveBeenCalledWith("(display-mode: standalone) and (pointer: coarse)")
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/ngsw.json", { cache: "no-store" })
    expect(openWithAction).toHaveBeenCalledExactlyOnceWith("New version available", "Update", expect.any(Function))
    expect(reload).not.toHaveBeenCalled()
  })

  it("should reload the page only when the update is accepted", async () => {
    publish(NEW_MAIN)
    setUp()
    await resume()

    openWithAction.mock.calls[0][2]()

    expect(reload).toHaveBeenCalledOnce()
  })

  it("should warn when the connection returns", async () => {
    publish(NEW_MAIN)
    setUp()

    await reconnect()

    expect(openWithAction).toHaveBeenCalledOnce()
  })

  it("should not warn when the page already runs the published version", async () => {
    publish(CURRENT_MAIN)
    setUp()

    await resume()

    expect(fetchMock).toHaveBeenCalledOnce()
    expect(openWithAction).not.toHaveBeenCalled()
  })

  it("should not look for a new version when the app goes to the background", async () => {
    page.visibilityState = "hidden"
    setUp()

    await resume()

    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("should not warn when there is no connection", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"))
    setUp()

    await resume()

    expect(openWithAction).not.toHaveBeenCalled()
  })

  it("should not warn when the published version is not readable", async () => {
    publish(NEW_MAIN, 503)
    setUp()

    await resume()

    expect(openWithAction).not.toHaveBeenCalled()
  })

  it("should not warn when the version of the page is unknown", async () => {
    page.querySelector.mockReturnValue(null)
    setUp()

    await resume()

    expect(fetchMock).not.toHaveBeenCalled()
    expect(openWithAction).not.toHaveBeenCalled()
  })

  it("should do nothing outside the app installed on a touch device", () => {
    setUp({ installed: false })

    expect(page.addEventListener).not.toHaveBeenCalled()
    expect(windowListener).not.toHaveBeenCalled()
  })

  it("should do nothing on the server", () => {
    setUp({ platform: "server" })

    expect(matchMedia).not.toHaveBeenCalled()
    expect(page.addEventListener).not.toHaveBeenCalled()
  })
})
