import { TestBed } from "@angular/core/testing"
import { TEAM_IMAGE_READER, TeamImageImportService } from "@features/team-image/team-image-import.service"
import { TabImage, TeamImageError } from "@ocr"
const tabImage = (preview: string): TabImage => ({ id: preview.length, preview })

const MOVES = tabImage("malamar-moves")
const STATS = tabImage("malamar-stats")
const OTHER_MOVES = tabImage("metagross-moves")
const OTHER_STATS = tabImage("charizard-stats")
const FILE = new File(["pixels"], "team.png", { type: "image/png" })

describe("TeamImageImportService", () => {
  let service: TeamImageImportService
  const findTabImages = vi.fn()
  const readTabImages = vi.fn()
  const close = vi.fn()
  const prepare = vi.fn()

  afterEach(() => vi.unstubAllGlobals())

  beforeEach(() => {
    localStorage.clear()
    findTabImages.mockReset()
    readTabImages.mockReset()
    close.mockReset()
    prepare.mockReset()
    TestBed.configureTestingModule({ providers: [TeamImageImportService, { provide: TEAM_IMAGE_READER, useValue: { findTabImages, readTabImages, close, prepare } }] })
    service = TestBed.inject(TeamImageImportService)
  })

  it("should return the team text and show the image in its tab", async () => {
    findTabImages.mockResolvedValue({ moves: MOVES, stats: null })
    readTabImages.mockResolvedValue({ text: "Malamar @ Malamarite", stats: null })

    const text = await service.read([FILE])

    expect(text).toBe("Malamar @ Malamarite")
    expect(findTabImages).toHaveBeenCalledWith([FILE])
    expect(readTabImages).toHaveBeenCalledWith({ moves: MOVES, stats: null }, "en")
    expect(service.tabs()).toEqual({ moves: MOVES, stats: null })
    expect(service.reading()).toBe(false)
    expect(service.readingTabs()).toEqual([])
  })

  it("should mark only the new tab while it is read", async () => {
    let readingTabs: string[] = []
    findTabImages.mockResolvedValueOnce({ moves: MOVES, stats: null }).mockResolvedValueOnce({ moves: null, stats: STATS })
    readTabImages.mockResolvedValueOnce({ text: "moves", stats: null }).mockImplementationOnce(async () => {
      readingTabs = service.readingTabs()

      return { text: "moves and stats", stats: STATS }
    })

    await service.read([FILE])
    await service.read([FILE])

    expect(readingTabs).toEqual(["stats"])
    expect(readTabImages).toHaveBeenLastCalledWith({ moves: MOVES, stats: STATS }, "en")
  })

  it("should start a new team when a Moves tab comes after a complete one", async () => {
    findTabImages.mockResolvedValueOnce({ moves: MOVES, stats: STATS }).mockResolvedValueOnce({ moves: OTHER_MOVES, stats: null })
    readTabImages.mockResolvedValueOnce({ text: "text", stats: STATS }).mockResolvedValueOnce({ text: "text", stats: null })

    await service.read([FILE])
    await service.read([FILE])

    expect(service.tabs()).toEqual({ moves: OTHER_MOVES, stats: null })
  })

  it("should keep the image and show the message when the team is refused", async () => {
    findTabImages.mockResolvedValue({ moves: null, stats: STATS })
    readTabImages.mockRejectedValue(new TeamImageError("no-moves"))

    const text = await service.read([FILE])

    expect(text).toBeNull()
    expect(service.error()).toBe("This is the Stats tab. Now add the Moves & More tab of the same team.")
    expect(service.tabs()).toEqual({ moves: null, stats: STATS })
    expect(service.reading()).toBe(false)
  })

  it("should drop the text of the previous team when the new one is refused", async () => {
    findTabImages.mockResolvedValueOnce({ moves: MOVES, stats: null }).mockResolvedValueOnce({ moves: OTHER_MOVES, stats: null })
    readTabImages.mockResolvedValueOnce({ text: "Malamar @ Malamarite", stats: null }).mockRejectedValueOnce(new TeamImageError("unreadable"))

    await service.read([FILE])
    const firstText = service.text()
    await service.read([FILE])

    expect(firstText).toBe("Malamar @ Malamarite")
    expect(service.tabs()).toEqual({ moves: OTHER_MOVES, stats: null })
    expect(service.text()).toBe("")
  })

  it("should keep the text of the team when only its first Stats tab is refused", async () => {
    findTabImages.mockResolvedValueOnce({ moves: MOVES, stats: null }).mockResolvedValueOnce({ moves: null, stats: STATS })
    readTabImages.mockResolvedValueOnce({ text: "Malamar @ Malamarite", stats: null }).mockRejectedValueOnce(new TeamImageError("unreadable"))

    await service.read([FILE])
    await service.read([FILE])

    expect(service.tabs()).toEqual({ moves: MOVES, stats: STATS })
    expect(service.text()).toBe("Malamar @ Malamarite")
  })

  it("should drop the text with SPs when the Stats tab that replaces its own is refused", async () => {
    findTabImages.mockResolvedValueOnce({ moves: MOVES, stats: STATS }).mockResolvedValueOnce({ moves: null, stats: OTHER_STATS })
    readTabImages.mockResolvedValueOnce({ text: "Malamar with SPs", stats: STATS }).mockRejectedValueOnce(new TeamImageError("different-teams"))

    await service.read([FILE])
    await service.read([FILE])

    expect(service.text()).toBe("")
  })

  it("should keep the text when the image has no team", async () => {
    findTabImages.mockResolvedValueOnce({ moves: MOVES, stats: null }).mockRejectedValueOnce(new TeamImageError("no-team"))
    readTabImages.mockResolvedValueOnce({ text: "Malamar @ Malamarite", stats: null })

    await service.read([FILE])
    await service.read([FILE])

    expect(service.tabs()).toEqual({ moves: MOVES, stats: null })
    expect(service.text()).toBe("Malamar @ Malamarite")
  })

  it("should let the next team leave out a Stats tab already refused", async () => {
    findTabImages.mockResolvedValueOnce({ moves: MOVES, stats: OTHER_STATS }).mockResolvedValueOnce({ moves: OTHER_MOVES, stats: null })
    readTabImages.mockRejectedValueOnce(new TeamImageError("different-teams")).mockResolvedValueOnce({ text: "Metagross @ Metagrossite", stats: null })

    await service.read([FILE])
    const text = await service.read([FILE])

    expect(readTabImages).toHaveBeenNthCalledWith(1, { moves: MOVES, stats: OTHER_STATS }, "en")
    expect(readTabImages).toHaveBeenNthCalledWith(2, { moves: OTHER_MOVES, stats: { ...OTHER_STATS, isOptional: true } }, "en")
    expect(text).toBe("Metagross @ Metagrossite")
    expect(service.tabs()).toEqual({ moves: OTHER_MOVES, stats: null })
  })

  it("should not leave out a Stats tab that came before its Moves tab", async () => {
    findTabImages.mockResolvedValueOnce({ moves: null, stats: STATS }).mockResolvedValueOnce({ moves: MOVES, stats: null })
    readTabImages.mockRejectedValueOnce(new TeamImageError("no-moves")).mockResolvedValueOnce({ text: "Malamar with SPs", stats: STATS })

    await service.read([FILE])
    await service.read([FILE])

    expect(readTabImages).toHaveBeenLastCalledWith({ moves: MOVES, stats: STATS }, "en")
  })

  it("should replace the message of a refused text with the result of the next image", async () => {
    findTabImages.mockResolvedValue({ moves: MOVES, stats: null })
    readTabImages.mockResolvedValue({ text: "Malamar @ Malamarite", stats: null })

    service.refuseText()
    const message = service.error()
    await service.read([FILE])

    expect(message).toBe("This is not a screenshot or an X post link.")
    expect(service.error()).toBe("")
  })

  it("should open the reader ahead of the image and while a post is downloaded", async () => {
    vi.stubGlobal("fetch", async () => new Response("", { status: 404 }))

    service.prepare()
    const callsBeforePost = prepare.mock.calls.length
    await service.readPost({ user: "Huyubare_Poke", id: "2134676077519773955" })

    expect(callsBeforePost).toBe(1)
    expect(prepare).toHaveBeenCalledTimes(2)
  })

  it("should clear the message on the next reading", async () => {
    findTabImages.mockRejectedValueOnce(new TeamImageError("no-team")).mockResolvedValueOnce({ moves: MOVES, stats: null })
    readTabImages.mockResolvedValue({ text: "text", stats: null })

    await service.read([FILE])
    await service.read([FILE])

    expect(service.error()).toBe("")
  })

  it("should keep the reader open between images and close it with the window", async () => {
    findTabImages.mockResolvedValue({ moves: MOVES, stats: null })
    readTabImages.mockResolvedValue({ text: "text", stats: null })

    await service.read([FILE])

    expect(close).not.toHaveBeenCalled()

    TestBed.resetTestingModule()

    expect(close).toHaveBeenCalledTimes(1)
  })

  it("should read the images of a post, skipping the ones without a team", async () => {
    vi.stubGlobal(
      "fetch",
      async (url: string) => new Response(url.startsWith("/api") ? JSON.stringify({ images: ["https://pbs.twimg.com/media/HO8oZ_IagAAs3xf?format=jpg&name=orig", "https://pbs.twimg.com/media/HO8oZ-4awAA8S2u?format=jpg&name=orig"] }) : "pixels")
    )
    findTabImages.mockResolvedValue({ moves: MOVES, stats: STATS })
    readTabImages.mockResolvedValue({ text: "Gholdengo @ Choice Scarf", stats: STATS })

    const text = await service.readPost({ user: "tikuwa_0123", id: "2084929590137684181" })

    expect(text).toBe("Gholdengo @ Choice Scarf")
    expect(findTabImages.mock.calls[0][0].map((file: File) => file.name)).toEqual(["post-1.jpg", "post-2.jpg"])
    expect(findTabImages.mock.calls[0][1]).toBe(true)
    expect(service.reading()).toBe(false)
  })

  it("should show the Stats tab of the post that matched the team", async () => {
    const ranking = tabImage("ranking-stats")
    const matching = tabImage("gholdengo-stats")
    vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ images: [] })))
    findTabImages.mockResolvedValue({ moves: MOVES, stats: { ...ranking, others: [matching] } })
    readTabImages.mockResolvedValue({ text: "Gholdengo @ Choice Scarf", stats: matching })

    await service.readPost({ user: "tikuwa_0123", id: "2084929590137684181" })

    expect(service.tabs()).toEqual({ moves: MOVES, stats: matching })
  })

  it("should leave the Stats tab empty when no tab of the post matched the team", async () => {
    vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ images: [] })))
    findTabImages.mockResolvedValue({ moves: MOVES, stats: { ...OTHER_MOVES, others: [] } })
    readTabImages.mockResolvedValue({ text: "Malamar @ Malamarite", stats: null })

    await service.readPost({ user: "k_moou", id: "2063616989021823217" })

    expect(service.tabs()).toEqual({ moves: MOVES, stats: null })
  })

  it("should show the message when the post cannot be opened", async () => {
    vi.stubGlobal("fetch", async () => new Response('{"error":"No images"}', { status: 404 }))

    const text = await service.readPost({ user: "Huyubare_Poke", id: "1" })

    expect(text).toBeNull()
    expect(findTabImages).not.toHaveBeenCalled()
    expect(service.error()).toBe("Could not open this post. Save its images and add them here.")
  })

  it("should ignore an empty selection", async () => {
    const text = await service.read([])

    expect(text).toBeNull()
    expect(findTabImages).not.toHaveBeenCalled()
  })

  it("should ignore a new image while another one is read", async () => {
    findTabImages.mockResolvedValue({ moves: MOVES, stats: null })
    readTabImages.mockResolvedValue({ text: "first", stats: null })

    const [first, second] = await Promise.all([service.read([FILE]), service.read([FILE])])

    expect(first).toBe("first")
    expect(second).toBeNull()
    expect(findTabImages).toHaveBeenCalledTimes(1)
  })
})
