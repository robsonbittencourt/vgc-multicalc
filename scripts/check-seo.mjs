import { existsSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const SITE = "https://vgcmulticalc.com"
const DIST = resolve(dirname(fileURLToPath(import.meta.url)), "../dist/browser")

const errors = []
const pages = new Map()
const urls = [...readFileSync(join(DIST, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])

function readPage(url) {
  const file = join(DIST, url.slice(SITE.length), "index.html")

  if (!existsSync(file)) return null

  const html = readFileSync(file, "utf8")
  const tags = [...html.matchAll(/<link [^>]*rel="alternate"[^>]*>/g)].map(match => match[0])

  return {
    lang: html.match(/<html[^>]*lang="([^"]+)"/)?.[1],
    title: html.match(/<title>([^<]*)<\/title>/)?.[1],
    description: html.match(/<meta name="description" content="([^"]*)"/)?.[1],
    image: html.match(/<meta property="og:image" content="([^"]+)"/)?.[1],
    canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    alternates: new Map(tags.map(tag => [tag.match(/hreflang="([^"]+)"/)[1], tag.match(/href="([^"]+)"/)[1]]))
  }
}

for (const url of urls) {
  const page = readPage(url)

  if (page) pages.set(url, page)
  else errors.push(`${url}: in the sitemap but not prerendered`)
}

for (const [url, page] of pages) {
  const prefix = url.slice(SITE.length).split("/")[1]
  const isEnglish = page.lang === "en"
  const english = page.alternates.get("en")

  if (page.canonical !== url) errors.push(`${url}: canonical is ${page.canonical}`)
  if (!page.image?.startsWith(`${SITE}/assets/media/og/`) || !existsSync(join(DIST, page.image.slice(SITE.length)))) errors.push(`${url}: preview image ${page.image} does not exist`)
  if (!page.image?.includes(`/${page.lang}/`)) errors.push(`${url}: preview image is not in ${page.lang}`)
  if (!isEnglish && prefix !== page.lang.toLowerCase()) errors.push(`${url}: lang is ${page.lang}`)
  if (![...page.alternates.values()].includes(url)) errors.push(`${url}: does not list itself`)
  if (page.alternates.get("x-default") !== english) errors.push(`${url}: x-default is not the English page`)
  if (!isEnglish && pages.get(english)?.title === page.title) errors.push(`${url}: title is not translated`)
  if (!isEnglish && pages.get(english)?.description === page.description) errors.push(`${url}: description is not translated`)

  for (const alternate of page.alternates.values()) {
    if (![...(pages.get(alternate)?.alternates.values() ?? [])].includes(url)) errors.push(`${url}: ${alternate} does not link back`)
  }
}

for (const error of errors) console.error(error)

console.log(`${pages.size} pages checked: ${errors.length} errors`)

process.exit(errors.length ? 1 : 0)
