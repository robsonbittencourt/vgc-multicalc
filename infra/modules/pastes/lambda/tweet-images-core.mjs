import { clientAddress, clientKey } from "./core.mjs"

export const TWEET_REQUESTS_PER_WINDOW = 10
export const TWEETS_PER_INSTANCE_WINDOW = 60
export const TWEET_WINDOW_MS = 60000
export const MAX_PHOTOS = 4
export const MAX_PAGE_BYTES = 1000000
export const PAGE_TIMEOUT_MS = 2500
export const SHORT_LINK_TIMEOUT_MS = 1500
export const PREVIEW_AGENT = "Twitterbot/1.0"

const TWEET_PATH = /^\/api\/tweets\/([A-Za-z0-9_]{1,15})\/(\d{1,19})$/
const SHORT_LINK_PATH = /^\/api\/tweets\/t\.co\/([A-Za-z0-9]{1,15})$/
const POST_ADDRESS = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})(?:\/web)?\/status\/(\d{1,19})(?:[/?#]|$)/
const NO_AUTHOR = "i"
const ANY_AUTHOR = "x"
const MEDIA = /https:\/\/pbs\.twimg\.com\/media\/([A-Za-z0-9_-]{5,40})/g
const JSON_HEADERS = { "content-type": "application/json" }
const FOUND_CACHE_CONTROL = "public, max-age=3600, s-maxage=86400"
const NOT_FOUND_CACHE_CONTROL = "public, max-age=0, s-maxage=300"
const NO_STORE = "no-store"
const EVERYONE = "everyone"

export const parseTweetPath = path => tweetOf(TWEET_PATH.exec(path))

export const parsePostAddress = address => tweetOf(POST_ADDRESS.exec(address))

const tweetOf = match => (match ? { user: match[1], id: match[2] } : null)

export const shortLinkCode = path => SHORT_LINK_PATH.exec(path)?.[1] ?? null

export const photoPageUrl = ({ user, id }, photo) => `https://x.com/${user === NO_AUTHOR ? ANY_AUTHOR : user}/status/${id}/photo/${photo}`

export const imageUrl = (media, format = "jpg") => `https://pbs.twimg.com/media/${media}?format=${format}&name=4096x4096`

export const imageFormat = (media, pages) => (pages.some(page => page.includes(`/media/${media}.png`) || page.includes(`/media/${media}?format=png`)) ? "png" : "jpg")

export function mainMedia(page) {
  const counts = new Map()

  for (const [, media] of page.matchAll(MEDIA)) counts.set(media, (counts.get(media) ?? 0) + 1)

  return [...counts].reduce((best, entry) => (best === null || entry[1] > best[1] ? entry : best), null)?.[0] ?? null
}

export function photoMedia(pages) {
  const media = []

  for (const page of pages) {
    const found = mainMedia(page)

    if (found === null || media.includes(found)) break

    media.push(found)
  }

  return media
}

export function tweetImagesHandler({ fetchPage, openShortLink, now, allowRequest, allowInstance }) {
  return async request => {
    if (request.method !== "GET") return answer(405, { error: "Method not allowed" }, NO_STORE)

    const linkedTweet = parseTweetPath(request.path)
    const code = shortLinkCode(request.path)

    if (!linkedTweet && !code) return answer(404, { error: "Not found" }, NOT_FOUND_CACHE_CONTROL)

    const requestTime = now()

    if (!allowRequest(clientKey(clientAddress(request.headers)), requestTime)) return answer(429, { error: "Too many requests" }, NO_STORE)
    if (!allowInstance(EVERYONE, requestTime)) return answer(429, { error: "Busy" }, NO_STORE)

    const address = code && (await openShortLink(code))

    if (code && address === null) return answer(502, { error: "Post unavailable" }, NO_STORE)

    const tweet = linkedTweet ?? parsePostAddress(address)

    if (!tweet) return answer(404, { error: "Not a post" }, NOT_FOUND_CACHE_CONTROL)

    const pages = await Promise.all(Array.from({ length: MAX_PHOTOS }, (_, index) => fetchPage(photoPageUrl(tweet, index + 1))))

    if (pages[0] === null) return answer(502, { error: "Post unavailable" }, NO_STORE)

    const found = pages.map(page => page ?? "")
    const media = photoMedia(found)

    if (media.length === 0) return answer(404, { error: "No images" }, NOT_FOUND_CACHE_CONTROL)

    const hasEveryImage = !pages.slice(0, media.length + 1).includes(null)

    return answer(200, { images: media.map(id => imageUrl(id, imageFormat(id, found))) }, hasEveryImage ? FOUND_CACHE_CONTROL : NO_STORE)
  }
}

function answer(statusCode, value, cacheControl) {
  return { statusCode, headers: { ...JSON_HEADERS, "cache-control": cacheControl }, body: JSON.stringify(value) }
}

export function pageFetcher(fetch, timeoutMs = PAGE_TIMEOUT_MS, maxBytes = MAX_PAGE_BYTES) {
  return async url => {
    try {
      const response = await fetch(url, { headers: { "user-agent": PREVIEW_AGENT }, signal: AbortSignal.timeout(timeoutMs) })

      if (response.status === 404) return ""
      if (!response.ok) return null

      const page = await response.text()

      return page.length > maxBytes ? null : page
    } catch {
      return null
    }
  }
}

export function shortLinkOpener(fetch, timeoutMs = SHORT_LINK_TIMEOUT_MS) {
  return async code => {
    try {
      const response = await fetch(`https://t.co/${code}`, { headers: { "user-agent": PREVIEW_AGENT }, redirect: "manual", signal: AbortSignal.timeout(timeoutMs) })

      return response.headers.get("location") ?? ""
    } catch {
      return null
    }
  }
}
