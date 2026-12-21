import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { requestLimiter } from "../lambda/core.mjs"
import {
  imageFormat,
  imageUrl,
  mainMedia,
  MAX_PAGE_BYTES,
  pageFetcher,
  parsePostAddress,
  parseTweetPath,
  photoMedia,
  photoPageUrl,
  PREVIEW_AGENT,
  shortLinkCode,
  shortLinkOpener,
  TWEET_REQUESTS_PER_WINDOW,
  tweetImagesHandler
} from "../lambda/tweet-images-core.mjs"

const NOW = new Date("2026-12-20T18:04:11.000Z")
const HEADERS = { "cloudfront-viewer-address": "203.0.113.7:51234" }
const PATH = "/api/tweets/Huyubare_Poke/2134676077519773955"
const MOVES = "HZ_kfYpXQAABc7H"
const STATS = "HZ_kgAbXYAAkdAA"

const photoPage = (main, others = []) =>
  [
    `<meta content="https://pbs.twimg.com/media/${main}?format=jpg&name=large" property="og:image"/>`,
    `<img src="https://pbs.twimg.com/media/${main}?format=jpg&name=small"/>`,
    ...others.map(media => `<img src="https://pbs.twimg.com/media/${media}?format=jpg&name=small"/>`),
    '<img src="https://pbs.twimg.com/profile_images/2127356179927977984/PcsrBBhB_400x400.jpg"/>'
  ].join("\n")

const PAGES = { 1: photoPage(MOVES), 2: photoPage(STATS, [MOVES]), 3: photoPage(MOVES), 4: photoPage(MOVES) }

function fakeFetchPage(pages = PAGES) {
  const urls = []

  return {
    urls,
    fetchPage: async url => {
      urls.push(url)

      return pages[url.at(-1)]
    }
  }
}

const handlerWith = ({ fetchPage = fakeFetchPage().fetchPage, openShortLink = async () => null, allowRequest = () => true, allowInstance = () => true } = {}) =>
  tweetImagesHandler({ fetchPage, openShortLink, now: () => NOW, allowRequest, allowInstance })

describe("parseTweetPath", () => {
  it("should read the author and the post number", () => {
    assert.deepEqual(parseTweetPath(PATH), { user: "Huyubare_Poke", id: "2134676077519773955" })
  })

  it("should refuse anything that is not an author and a post number", () => {
    const paths = [
      "/api/tweets/Huyubare_Poke",
      "/api/tweets/../2134676077519773955",
      "/api/tweets/i.d/2134676077519773955",
      "/api/tweets/a_name_longer_than_15/1",
      "/api/tweets/Huyubare_Poke/21346760775197739551",
      "/api/tweets/Huyubare_Poke/12a",
      "/api/tweets/Huyubare_Poke/1/photo/2"
    ]

    assert.deepEqual(paths.map(parseTweetPath), [null, null, null, null, null, null, null])
  })
})

describe("short links", () => {
  it("should read the code of a t.co link", () => {
    const paths = ["/api/tweets/t.co/VGccy5UCZV", "/api/tweets/t.co/", "/api/tweets/t.co/VGccy5UCZV/x", PATH]

    assert.deepEqual(paths.map(shortLinkCode), ["VGccy5UCZV", null, null, null])
  })

  it("should read the post of an address and refuse other sites", () => {
    const addresses = [
      "https://twitter.com/tikuwa_0123/status/2084929590137684181/photo/1",
      "https://x.com/i/status/2084929590137684181",
      "https://x.com/i/web/status/2084929590137684181?s=20",
      "https://notx.com/tikuwa_0123/status/2084929590137684181",
      "https://pokepast.es/2084929590137684181",
      ""
    ]

    const id = "2084929590137684181"
    assert.deepEqual(addresses.map(parsePostAddress), [{ user: "tikuwa_0123", id }, { user: "i", id }, { user: "i", id }, null, null, null])
  })
})

describe("photo urls", () => {
  it("should build the photo page and the full size image addresses", () => {
    assert.equal(photoPageUrl({ user: "tikuwa_0123", id: "2084929590137684181" }, 3), "https://x.com/tikuwa_0123/status/2084929590137684181/photo/3")
    assert.equal(photoPageUrl({ user: "i", id: "2084929590137684181" }, 1), "https://x.com/x/status/2084929590137684181/photo/1")
    assert.equal(imageUrl(STATS), "https://pbs.twimg.com/media/HZ_kgAbXYAAkdAA?format=jpg&name=4096x4096")
    assert.equal(imageUrl("HaFlDyAXsAA1yxL", "png"), "https://pbs.twimg.com/media/HaFlDyAXsAA1yxL?format=png&name=4096x4096")
  })

  it("should ask for a PNG only when the photo page shows the image as one", () => {
    assert.equal(imageFormat(MOVES, [photoPage(MOVES)]), "jpg")
    assert.equal(imageFormat(MOVES, [photoPage(MOVES), `<img src="https://pbs.twimg.com/media/${STATS}?format=png&name=small"/>`]), "jpg")
    assert.equal(imageFormat(STATS, [photoPage(MOVES), `<img src="https://pbs.twimg.com/media/${STATS}?format=png&name=small"/>`]), "png")
    assert.equal(imageFormat(STATS, [`"https://pbs.twimg.com/media/${STATS}.png"`]), "png")
  })
})

describe("mainMedia", () => {
  it("should pick the image the photo page shows the most", () => {
    assert.equal(mainMedia(photoPage(STATS, [MOVES])), STATS)
  })

  it("should find nothing in a page without post images", () => {
    assert.equal(mainMedia('<img src="https://pbs.twimg.com/profile_images/1/a.jpg"/>'), null)
  })
})

describe("photoMedia", () => {
  it("should stop when a photo page repeats an image or shows none", () => {
    assert.deepEqual(photoMedia([photoPage(MOVES), photoPage(STATS, [MOVES]), photoPage(MOVES), photoPage(STATS)]), [MOVES, STATS])
    assert.deepEqual(photoMedia([photoPage(MOVES), "", photoPage(STATS)]), [MOVES])
  })
})

describe("tweetImagesHandler", () => {
  it("should answer the original images of the post and cache them for a day", async () => {
    const { urls, fetchPage } = fakeFetchPage()

    const response = await handlerWith({ fetchPage })({ method: "GET", path: PATH, headers: HEADERS })

    assert.deepEqual(response, {
      statusCode: 200,
      headers: { "content-type": "application/json", "cache-control": "public, max-age=3600, s-maxage=86400" },
      body: JSON.stringify({ images: [imageUrl(MOVES), imageUrl(STATS)] })
    })
    assert.deepEqual(
      urls,
      [1, 2, 3, 4].map(photo => `https://x.com/Huyubare_Poke/status/2134676077519773955/photo/${photo}`)
    )
  })

  it("should answer the PNG of a post whose image is a PNG", async () => {
    const page = '<img src="https://pbs.twimg.com/media/HaFlDyAXsAA1yxL?format=png&name=large"/>'

    const response = await handlerWith({ fetchPage: fakeFetchPage({ 1: page, 2: page, 3: page, 4: page }).fetchPage })({ method: "GET", path: PATH, headers: HEADERS })

    assert.deepEqual(JSON.parse(response.body), { images: ["https://pbs.twimg.com/media/HaFlDyAXsAA1yxL?format=png&name=4096x4096"] })
  })

  it("should only accept GET", async () => {
    const response = await handlerWith()({ method: "POST", path: PATH, headers: HEADERS })

    assert.deepEqual(response, { statusCode: 405, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: '{"error":"Method not allowed"}' })
  })

  it("should not reach the network for an invalid path", async () => {
    const { urls, fetchPage } = fakeFetchPage()

    const response = await handlerWith({ fetchPage })({ method: "GET", path: "/api/tweets/x/../../admin", headers: HEADERS })

    assert.deepEqual(response, { statusCode: 404, headers: { "content-type": "application/json", "cache-control": "public, max-age=0, s-maxage=300" }, body: '{"error":"Not found"}' })
    assert.deepEqual(urls, [])
  })

  it("should limit each visitor before reaching the network", async () => {
    const { urls, fetchPage } = fakeFetchPage()
    const handler = handlerWith({ fetchPage, allowRequest: requestLimiter(TWEET_REQUESTS_PER_WINDOW) })

    for (let request = 0; request < TWEET_REQUESTS_PER_WINDOW; request++) await handler({ method: "GET", path: PATH, headers: HEADERS })

    const response = await handler({ method: "GET", path: PATH, headers: HEADERS })

    assert.deepEqual(response, { statusCode: 429, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: '{"error":"Too many requests"}' })
    assert.equal(urls.length, TWEET_REQUESTS_PER_WINDOW * 4)
  })

  it("should limit the whole instance before reaching the network", async () => {
    const { urls, fetchPage } = fakeFetchPage()
    const keys = []

    const response = await handlerWith({ fetchPage, allowInstance: key => keys.push(key) && false })({ method: "GET", path: PATH, headers: HEADERS })

    assert.deepEqual(response, { statusCode: 429, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: '{"error":"Busy"}' })
    assert.deepEqual(keys, ["everyone"])
    assert.deepEqual(urls, [])
  })

  it("should answer that a post without images has none", async () => {
    const response = await handlerWith({ fetchPage: fakeFetchPage({ 1: "", 2: "", 3: "", 4: "" }).fetchPage })({ method: "GET", path: PATH, headers: HEADERS })

    assert.deepEqual(response, { statusCode: 404, headers: { "content-type": "application/json", "cache-control": "public, max-age=0, s-maxage=300" }, body: '{"error":"No images"}' })
  })

  it("should not cache a failure to open the post", async () => {
    const response = await handlerWith({ fetchPage: fakeFetchPage({ 1: null, 2: photoPage(STATS) }).fetchPage })({ method: "GET", path: PATH, headers: HEADERS })

    assert.deepEqual(response, { statusCode: 502, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: '{"error":"Post unavailable"}' })
  })

  it("should not cache the images found before a photo page that failed", async () => {
    const response = await handlerWith({ fetchPage: fakeFetchPage({ 1: photoPage(MOVES), 2: null, 3: photoPage(STATS), 4: null }).fetchPage })({ method: "GET", path: PATH, headers: HEADERS })

    assert.deepEqual(JSON.parse(response.body), { images: [imageUrl(MOVES)] })
    assert.equal(response.headers["cache-control"], "no-store")
  })

  it("should cache the images when only a page after the last one failed", async () => {
    const response = await handlerWith({ fetchPage: fakeFetchPage({ ...PAGES, 4: null }).fetchPage })({ method: "GET", path: PATH, headers: HEADERS })

    assert.deepEqual(JSON.parse(response.body), { images: [imageUrl(MOVES), imageUrl(STATS)] })
    assert.equal(response.headers["cache-control"], "public, max-age=3600, s-maxage=86400")
  })

  it("should answer the images of the post behind a t.co link", async () => {
    const { urls, fetchPage } = fakeFetchPage()
    const codes = []
    const openShortLink = async code => {
      codes.push(code)

      return "https://twitter.com/Huyubare_Poke/status/2134676077519773955/photo/1"
    }

    const response = await handlerWith({ fetchPage, openShortLink })({ method: "GET", path: "/api/tweets/t.co/VGccy5UCZV", headers: HEADERS })

    assert.deepEqual(JSON.parse(response.body), { images: [imageUrl(MOVES), imageUrl(STATS)] })
    assert.deepEqual(codes, ["VGccy5UCZV"])
    assert.equal(urls[0], "https://x.com/Huyubare_Poke/status/2134676077519773955/photo/1")
  })

  it("should not reach X for a t.co link to another site", async () => {
    const { urls, fetchPage } = fakeFetchPage()

    const response = await handlerWith({ fetchPage, openShortLink: async () => "https://pokepast.es/2134676077519773955" })({ method: "GET", path: "/api/tweets/t.co/VGccy5UCZV", headers: HEADERS })

    assert.deepEqual(response, { statusCode: 404, headers: { "content-type": "application/json", "cache-control": "public, max-age=0, s-maxage=300" }, body: '{"error":"Not a post"}' })
    assert.deepEqual(urls, [])
  })

  it("should not cache a failure to open a t.co link", async () => {
    const response = await handlerWith()({ method: "GET", path: "/api/tweets/t.co/VGccy5UCZV", headers: HEADERS })

    assert.deepEqual(response, { statusCode: 502, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: '{"error":"Post unavailable"}' })
  })
})

describe("shortLinkOpener", () => {
  it("should answer where the link goes, without following it", async () => {
    const calls = []
    const openShortLink = shortLinkOpener(async (url, options) => {
      calls.push({ url, redirect: options.redirect, agent: options.headers["user-agent"], signal: options.signal instanceof AbortSignal })

      return new Response(null, { status: 301, headers: { location: "https://twitter.com/tikuwa_0123/status/2084929590137684181/photo/1" } })
    })

    assert.equal(await openShortLink("dw5wFFkDeG"), "https://twitter.com/tikuwa_0123/status/2084929590137684181/photo/1")
    assert.deepEqual(calls, [{ url: "https://t.co/dw5wFFkDeG", redirect: "manual", agent: PREVIEW_AGENT, signal: true }])
  })

  it("should tell a link that goes nowhere from one that could not be opened", async () => {
    const missing = shortLinkOpener(async () => new Response("", { status: 404 }))
    const broken = shortLinkOpener(async () => {
      throw new DOMException("The operation timed out.", "TimeoutError")
    })

    assert.deepEqual([await missing("abc"), await broken("abc")], ["", null])
  })
})

describe("pageFetcher", () => {
  const respond = (status, text) => async () => ({ ok: status >= 200 && status < 300, status, text: async () => text })

  it("should ask for the page as a link preview robot, with a time limit", async () => {
    const calls = []
    const fetchPage = pageFetcher(async (url, options) => {
      calls.push({ url, agent: options.headers["user-agent"], signal: options.signal instanceof AbortSignal })

      return respond(200, "<html>Metagross</html>")()
    })

    assert.equal(await fetchPage("https://x.com/Huyubare_Poke/status/2134676077519773955/photo/1"), "<html>Metagross</html>")
    assert.deepEqual(calls, [{ url: "https://x.com/Huyubare_Poke/status/2134676077519773955/photo/1", agent: PREVIEW_AGENT, signal: true }])
  })

  it("should read a missing post as a page without images", async () => {
    assert.equal(await pageFetcher(respond(404, "Not found"))("https://x.com/a/status/1/photo/1"), "")
  })

  it("should give up on errors, timeouts and pages too large", async () => {
    const results = await Promise.all([
      pageFetcher(respond(503, "Over capacity"))("https://x.com/a/status/1/photo/1"),
      pageFetcher(async () => {
        throw new DOMException("The operation timed out.", "TimeoutError")
      })("https://x.com/a/status/1/photo/1"),
      pageFetcher(respond(200, "x".repeat(MAX_PAGE_BYTES + 1)))("https://x.com/a/status/1/photo/1"),
      pageFetcher(respond(200, "x".repeat(41)), 2500, 40)("https://x.com/a/status/1/photo/1")
    ])

    assert.deepEqual(results, [null, null, null, null])
  })
})
