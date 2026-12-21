import { PostImagesError, postImages, postLink } from "@features/team-image/post-images"

const MOVES_URL = "https://pbs.twimg.com/media/HZ_kfYpXQAABc7H?format=jpg&name=orig"
const STATS_URL = "https://pbs.twimg.com/media/HZ_kgAbXYAAkdAA?format=jpg&name=orig"
const LINK = { user: "Huyubare_Poke", id: "2134676077519773955" }

const answer = (body: BodyInit, status = 200) => new Response(body, { status })

describe("postLink", () => {
  it("should read the author and the number of a post link", () => {
    const links = [
      "https://x.com/Huyubare_Poke/status/2134676077519773955?s=08",
      "  https://twitter.com/Huyubare_Poke/status/2134676077519773955  ",
      "x.com/Huyubare_Poke/status/2134676077519773955",
      "https://mobile.twitter.com/Huyubare_Poke/status/2134676077519773955/photo/1",
      "https://www.x.com/Huyubare_Poke/status/2134676077519773955#m"
    ]

    expect(links.map(postLink)).toEqual(links.map(() => LINK))
  })

  it("should read the links that hide the author", () => {
    const links = ["https://x.com/i/status/2134676077519773955", "https://x.com/i/web/status/2134676077519773955?s=20", "https://twitter.com/i/web/status/2134676077519773955"]

    expect(links.map(postLink)).toEqual(links.map(() => ({ user: "i", id: "2134676077519773955" })))
  })

  it("should read the links of the sites that show X posts in chats", () => {
    const links = ["fxtwitter", "vxtwitter", "fixupx", "fixvx"].map(site => `https://${site}.com/Huyubare_Poke/status/2134676077519773955`)

    expect(links.map(postLink)).toEqual(links.map(() => LINK))
  })

  it("should read the short link of a post", () => {
    expect(postLink(" https://t.co/VGccy5UCZV ")).toEqual({ user: "t.co", id: "VGccy5UCZV" })
  })

  it("should not take a team, another site or a link inside other text", () => {
    const texts = [
      "Froslass @ Froslassite",
      "https://pokepast.es/2134676077519773955",
      "https://x.com/Huyubare_Poke",
      "https://x.com/i/status/abc",
      "https://t.co/",
      "https://not.co/VGccy5UCZV",
      "https://notx.com/Huyubare_Poke/status/2134676077519773955",
      "Dragapult https://x.com/Huyubare_Poke/status/2134676077519773955"
    ]

    expect(texts.map(postLink)).toEqual(texts.map(() => null))
  })
})

describe("postImages", () => {
  afterEach(() => vi.unstubAllGlobals())

  it("should download the images of the post in order", async () => {
    const fetch = vi.fn(async (url: string) => (url.startsWith("/api") ? answer(JSON.stringify({ images: [MOVES_URL, STATS_URL] })) : answer(url === MOVES_URL ? "moves" : "stats-tab")))
    vi.stubGlobal("fetch", fetch)

    const files = await postImages(LINK)

    expect(fetch.mock.calls.map(([url]) => url)).toEqual(["/api/tweets/Huyubare_Poke/2134676077519773955", MOVES_URL, STATS_URL])
    expect(files.map(({ name, type, size }) => ({ name, type, size }))).toEqual([
      { name: "post-1.jpg", type: "image/jpeg", size: 5 },
      { name: "post-2.jpg", type: "image/jpeg", size: 9 }
    ])
  })

  it("should fail when the post cannot be opened", async () => {
    vi.stubGlobal("fetch", async () => answer('{"error":"No images"}', 404))

    await expect(postImages(LINK)).rejects.toBeInstanceOf(PostImagesError)
  })

  it("should fail when an image cannot be downloaded", async () => {
    vi.stubGlobal("fetch", async (url: string) => {
      if (url.startsWith("/api")) return answer(JSON.stringify({ images: [MOVES_URL] }))

      throw new TypeError("Failed to fetch")
    })

    const error = await postImages(LINK).catch(reason => reason)

    expect(error).toBeInstanceOf(PostImagesError)
    expect(error.message).toBe("Could not open the post")
  })
})
