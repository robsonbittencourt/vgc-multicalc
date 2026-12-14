import { execFileSync, spawn } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import sharp from "sharp"
import { languagePath, URL_LANGUAGES } from "@app/i18n/language-path"
import { registerUiTexts, uiText } from "@app/i18n/ui-text"
import { ogImagePath, OgScreen } from "@app/services/og-image"
import { Language } from "@data/i18n/localized-names"
import { ITEM_DETAILS } from "@data/item-data"

type Piece = { src: string; width: number; height: number }
type Rect = { x: number; y: number; width: number; height: number }
type Placed = { left: number; top: number; width: number }

const USAGE = "Usage: npm run og-screens -- [site origin] [output dir]"
const [origin = "http://localhost:4200", outputDir = "src/app"] = process.argv.slice(2)

const DEBUG_PORT = 9377
const LANGUAGES: Language[] = ["en", ...URL_LANGUAGES]
const BROWSER_LOCALES: Partial<Record<Language, string>> = { en: "en-US", "es-419": "es-MX" }
const CJK_FONTS: Partial<Record<Language, string>> = { ja: "Noto Sans CJK JP", ko: "Noto Sans CJK KR", "zh-Hans": "Noto Sans CJK SC", "zh-Hant": "Noto Sans CJK TC" }
const WIDGET = "#212121"
const HIGHLIGHT = "#45445f"
const FULL_WIDTH = 1152
const HALF_WIDTH = 571
const BODY_HEIGHT = 452

const DAMAGE_CALCULATOR: Record<Language, string> = {
  en: "Pokémon Damage Calculator",
  es: "Calculadora de daño Pokémon",
  "es-419": "Calculadora de daño Pokémon",
  ja: "ポケモン ダメージ計算ツール",
  fr: "Calculateur de dégâts Pokémon",
  de: "Pokémon-Schadensrechner",
  it: "Calcolatore danni Pokémon",
  ko: "포켓몬 데미지 계산기",
  "zh-Hans": "宝可梦伤害计算器",
  "zh-Hant": "寶可夢傷害計算機",
  "pt-BR": "Calculadora de dano Pokémon"
}

const TEAMS: [pokemon: string, item: string][][] = [
  [
    ["Charizard-Mega-Y", "Charizardite Y"],
    ["Rillaboom", "Assault Vest"],
    ["Sneasler", "White Herb"],
    ["Whimsicott", "Focus Sash"],
    ["Gholdengo", "Choice Specs"],
    ["Regidrago", "Life Orb"]
  ],
  [
    ["Garchomp-Mega-Z", "Garchompite Z"],
    ["Meganium-Mega", "Meganiumite"],
    ["Basculegion", "Choice Band"],
    ["Pelipper", "Damp Rock"],
    ["Grimmsnarl", "Light Clay"],
    ["Archaludon", "Assault Vest"]
  ],
  [
    ["Floette-Mega", "Floettite"],
    ["Incineroar", "Life Orb"],
    ["Torkoal", "Charcoal"],
    ["Venusaur", "Focus Sash"],
    ["Indeedee-F", "Rocky Helmet"],
    ["Farigiraf", "Psychic Seed"]
  ]
]

const PAGE_HELPERS = `
  const all = selector => [...document.querySelectorAll(selector)]
  const rect = element => element.getBoundingClientRect()
  const hideBelow = (selector, bottom) => all(selector).forEach(element => { if (rect(element).bottom > bottom + 1) element.style.visibility = "hidden" })
`

const CAPTURE_STYLES = ".handle, .middle-section-buttons { visibility: hidden !important } .left-side { transform: translateY(-8px) }"

const sleep = (ms: number) => new Promise(done => setTimeout(done, ms))
const fileUrl = (path: string) => pathToFileURL(resolve(path)).href

const workDir = mkdtempSync(join(tmpdir(), "og-screens-"))
let pieceCount = 0

main()

async function main() {
  if (!/^https?:\/\//.test(origin)) throw new Error(USAGE)

  if (existsSync(join(outputDir, dirname(ogImagePath("home", "en"))))) throw new Error("This version already exists. Bump OG_IMAGE_VERSION in src/app/services/og-image.ts, because published assets never change.")

  for (const font of Object.values(CJK_FONTS)) {
    if (!execFileSync("fc-list", [font], { encoding: "utf8" })) throw new Error(`Font ${font} is not installed`)
  }

  for (const language of URL_LANGUAGES) {
    registerUiTexts(language, (await import(`@app/i18n/${language}/ui`)).UI_TEXTS)
  }

  const browser = await openBrowser()

  try {
    for (const [index, language] of LANGUAGES.entries()) {
      await buildLanguage(browser, language)
      console.log(`${index + 1}/${LANGUAGES.length} ${language}`)
    }
  } finally {
    await browser.close()
    rmSync(workDir, { recursive: true, force: true })
  }
}

type Browser = Awaited<ReturnType<typeof openBrowser>>

async function openBrowser() {
  const chrome = spawn("google-chrome", ["--headless=new", `--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${join(workDir, "profile")}`, "--hide-scrollbars", "--allow-file-access-from-files", "about:blank"], { stdio: "ignore" })
  const exited = new Promise(done => chrome.once("exit", done))
  const socket = new WebSocket(await debuggerUrl())
  const pending = new Map<number, { resolve: (result: any) => void; reject: (error: Error) => void }>()
  const loadListeners: (() => void)[] = []
  let lastId = 0

  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data)

    if (message.method === "Page.loadEventFired") loadListeners.splice(0).forEach(listener => listener())

    const call = pending.get(message.id)

    if (!call) return

    pending.delete(message.id)

    if (message.error) call.reject(new Error(message.error.message))
    else call.resolve(message.result)
  }

  await new Promise(done => (socket.onopen = done))

  const send = (method: string, params: object = {}) =>
    new Promise<any>((resolve, reject) => {
      pending.set(++lastId, { resolve, reject })
      socket.send(JSON.stringify({ id: lastId, method, params }))
    })

  const run = async (body: string) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression: `(async () => { ${PAGE_HELPERS} ${body} })()`, awaitPromise: true, returnByValue: true })

    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text)

    return result.value
  }

  await send("Page.enable")
  await send("Network.enable")
  await send("Network.setBypassServiceWorker", { bypass: true })
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }] })

  return {
    run,
    resize: (width: number, height: number, deviceScaleFactor: number) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor, mobile: false }),
    navigate: async (url: string) => {
      const loaded = new Promise<void>(done => loadListeners.push(done))
      await send("Page.navigate", { url })
      await loaded
    },
    useLanguage: async (language: Language) => {
      await send("Storage.clearDataForOrigin", { origin, storageTypes: "all" })
      await send("Emulation.setLocaleOverride", { locale: BROWSER_LOCALES[language] ?? language })
    },
    screenshot: async (clip?: Rect) => Buffer.from((await send("Page.captureScreenshot", { format: "png", ...(clip && { clip: { ...clip, scale: 1 } }) })).data, "base64"),
    close: async () => {
      chrome.kill()
      await exited
    }
  }
}

async function debuggerUrl(): Promise<string> {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json`)).json()

      return targets.find((target: { type: string }) => target.type === "page").webSocketDebuggerUrl
    } catch {
      await sleep(200)
    }
  }

  throw new Error("Chrome did not start")
}

async function buildLanguage(browser: Browser, language: Language) {
  await browser.useLanguage(language)

  const title = (text: string) => uiText(text, language)

  await save(browser, language, "home", DAMAGE_CALCULATOR[language], await homeBody(browser, language))
  await save(browser, language, "team-vs-many", title("Team vs Many"), await cardsBody(browser, language, "/team-vs-many", 0))
  await save(browser, language, "many-vs-team", title("Many vs Team"), await cardsBody(browser, language, "/many-vs-team", 1))
  await save(browser, language, "speed-calc", title("Speed Calc"), await speedBody(browser, language))
  await save(browser, language, "probability-calc", title("Probability Calc"), await probabilityBody(browser, language))
  await save(browser, language, "type-calc", title("Type Calc"), await typeBody(browser, language))
  await save(browser, language, "teams", title("Pokémon Champions Teams"), teamsBody())
}

async function homeBody(browser: Browser, language: Language): Promise<string> {
  await openScreen(browser, language, "/one-vs-one")

  const badge = (index: number) => capture(browser, `return rect(all(".hud-container")[${index}])`)
  const moves = (side: string, offset: number) => capture(browser, `const list = rect(all('[data-cy="${side}-damage-result"] .mat-mdc-chip-set-stacked')[0]); return { x: list.x + ${offset}, y: list.y, width: list.width - 4, height: 74 }`)
  const side = (badgePiece: Piece, movesPiece: Piece, left: number) => block({ left, top: 0, width: HALF_WIDTH }, BODY_HEIGHT, WIDGET, image(badgePiece, { left: 12, top: 32, width: 545 }) + image(movesPiece, { left: 28, top: 256, width: 515 }))

  return side(await badge(0), await moves("left", 8), 0) + side(await badge(1), await moves("right", -4), 581)
}

async function cardsBody(browser: Browser, language: Language, path: string, teamMember: number): Promise<string> {
  await openScreen(browser, language, path, teamMember)

  const cards: string[] = []

  for (let index = 0; index < 4; index++) {
    const card = await capture(browser, `const card = rect(all("app-pokemon-card .body-main")[${index}]); const width = card.width - 4; return { x: card.x + 13, y: card.y - 3, width, height: (width * 210) / ${HALF_WIDTH} }`)

    cards.push(block({ left: (index % 2) * 581, top: Math.floor(index / 2) * 231, width: HALF_WIDTH }, 221, HIGHLIGHT, image(card, { left: 0, top: 0, width: HALF_WIDTH })))
  }

  return cards.join("")
}

async function speedBody(browser: Browser, language: Language): Promise<string> {
  await openScreen(browser, language, "/speed-calc")

  const row = (offset: number) =>
    capture(
      browser,
      `
      const boxes = all('[data-cy="speed-box"]')
      const actual = boxes.find(box => box.querySelector(".actual"))
      const line = boxes.filter(box => Math.abs(rect(box).y - rect(actual).y) < 3)
      const start = Math.max(0, Math.min(line.length - 10, line.indexOf(actual) - 4))
      const first = rect(line[start])

      return { x: first.x, y: first.y + ${offset} * first.height - 2, width: rect(line[start + 9]).right - first.x, height: 124 }
    `
    )

  return block({ left: 0, top: 0, width: FULL_WIDTH }, BODY_HEIGHT, WIDGET, image(await row(0), { left: 0, top: 2, width: FULL_WIDTH }) + image(await row(1), { left: 0, top: 228, width: FULL_WIDTH }))
}

async function probabilityBody(browser: Browser, language: Language): Promise<string> {
  await openScreen(browser, language, "/probability-calc", 1)
  await browser.run(`
    const bottom = rect(all("app-pokemon-probability .container .container")[0]).y + 153
    hideBelow('app-pokemon-probability [data-cy^="probability-turn-"], app-pokemon-probability .container .container *:not(:has(*))', bottom)
  `)

  const widget = (selector: string, height: number) => capture(browser, `const widget = rect(all("${selector} .container .container")[0]); return { x: widget.x - 4, y: widget.y, width: widget.width + 8, height: ${height} }`)
  const score = await widget("app-team-probability", 112)
  const table = await widget("app-pokemon-probability", 157)

  return block({ left: 0, top: 0, width: FULL_WIDTH }, 186, WIDGET, image(score, { left: 0, top: 3, width: FULL_WIDTH })) + block({ left: 0, top: 196, width: FULL_WIDTH }, 256, WIDGET, image(table, { left: 0, top: 0, width: FULL_WIDTH }))
}

async function typeBody(browser: Browser, language: Language): Promise<string> {
  await openScreen(browser, language, "/type-calc")

  const table = `const table = rect(all('[data-cy="defensive-coverage-table"]')[0]); const height = (table.width * ${BODY_HEIGHT}) / ${FULL_WIDTH};`

  await browser.run(`${table} hideBelow('[data-cy="defensive-coverage-table"] tbody tr', table.y + height)`)

  return block({ left: 0, top: 0, width: FULL_WIDTH }, BODY_HEIGHT, HIGHLIGHT, image(await capture(browser, `${table} return { x: table.x, y: table.y, width: table.width, height }`), { left: 0, top: 0, width: FULL_WIDTH }))
}

function teamsBody(): string {
  const sprite = (path: string, className: string) => `<img class="${className}" src="${fileUrl(`src/app/assets/sprites/${path}.webp`)}">`
  const itemSprite = (name: string) => Object.values(ITEM_DETAILS).find(item => item.name === name)!.sprite

  return TEAMS.map(team => `<div class="team">${team.map(([pokemon, item]) => `<div class="member">${sprite(`pokemon-home/${pokemon}`, "pokemon")}${sprite(`items/${itemSprite(item)}`, "item")}</div>`).join("")}</div>`).join("")
}

async function openScreen(browser: Browser, language: Language, path: string, teamMember = 0) {
  await browser.resize(1500, 1900, 2)
  await browser.navigate(`${origin}${languagePath(path, language)}/`)
  await sleep(2200)
  await browser.run(`document.querySelector('[data-cy="announcement-dismiss-forever"]')?.click()`)

  if (teamMember) await browser.run(`all('[data-cy="team-member-tab"]')[${teamMember}].click()`)

  await browser.run(`const style = document.createElement("style"); style.textContent = ${JSON.stringify(CAPTURE_STYLES)}; document.head.append(style)`)
  await waitFor(browser, `document.documentElement.lang === "${language}"`)

  if (path === "/speed-calc") await waitFor(browser, `!!document.querySelector('[data-cy="speed-box"] .actual')`)

  await waitFor(browser, `document.fonts.status === "loaded" && [...document.images].filter(image => rect(image).width && rect(image).top < 1900).every(image => image.complete && image.naturalWidth)`)
  await sleep(900)
  await browser.screenshot()
  await sleep(250)
}

async function waitFor(browser: Browser, condition: string) {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (await browser.run(`return ${condition}`)) return

    await sleep(150)
  }

  throw new Error(`Timed out waiting for ${condition}`)
}

async function capture(browser: Browser, area: string): Promise<Piece> {
  const clip: Rect = await browser.run(`const area = (() => { ${area} })(); return { x: area.x, y: area.y, width: area.width, height: area.height }`)
  const file = join(workDir, `piece-${++pieceCount}.png`)

  writeFileSync(file, await browser.screenshot(clip))

  return { src: fileUrl(file), width: clip.width, height: clip.height }
}

function block({ left, top, width }: Placed, height: number, background: string, content: string): string {
  return `<div class="block" style="left:${left}px;top:${top}px;width:${width}px;height:${height}px;background:${background}">${content}</div>`
}

function image(piece: Piece, { left, top, width }: Placed): string {
  return `<img src="${piece.src}" style="left:${left}px;top:${top}px;width:${width}px;height:${(piece.height * width) / piece.width}px">`
}

async function save(browser: Browser, language: Language, screen: OgScreen, title: string, body: string) {
  const page = join(workDir, "page.html")
  const output = join(outputDir, ogImagePath(screen, language))

  writeFileSync(page, pageHtml(language, title, body))
  await browser.resize(1200, 630, 1)
  await browser.navigate(fileUrl(page))
  await browser.run(`
    await Promise.all([document.fonts.load("700 20px Title"), ...[...document.images].map(image => image.decode())])
    const title = document.querySelector("h1 span")
    for (let size = 84; rect(title).width > ${FULL_WIDTH}; size--) title.style.fontSize = size + "px"
  `)
  await sleep(120)

  mkdirSync(dirname(output), { recursive: true })
  await sharp(await browser.screenshot())
    .png({ palette: true, quality: 95, effort: 8 })
    .toFile(output)
}

function pageHtml(language: Language, title: string, body: string): string {
  const font = fileUrl("infra/modules/pastes/lambda/fonts/roboto-700.ttf")

  return `<!doctype html>
<html lang="${language}">
<meta charset="utf-8">
<style>
  @font-face { font-family: Title; font-weight: 700; src: url(${font}) }
  * { box-sizing: border-box; margin: 0 }
  body { width: 1200px; height: 630px; overflow: hidden; background: #121212; color: #fff; font-family: Title, "${CJK_FONTS[language] ?? "Noto Sans CJK JP"}", sans-serif; font-weight: 700 }
  header { display: flex; align-items: center; gap: 14px; height: 62px; padding: 16px 24px 0; font-size: 34px }
  header img { width: 44px }
  h1 { height: 98px; padding: 0 24px; font-size: 84px; line-height: 92px; white-space: nowrap }
  h1 span { display: inline-block }
  main { position: absolute; left: 24px; top: 160px; width: ${FULL_WIDTH}px; height: ${BODY_HEIGHT}px }
  .block { position: absolute; overflow: hidden }
  .block img { position: absolute }
  .team { display: grid; grid-template-columns: repeat(6, 1fr); height: 144px; margin-bottom: 10px; padding: 0 10px; background: ${HIGHLIGHT} }
  .member { position: relative; display: flex; align-items: center; justify-content: center }
  .pokemon { width: 140px; height: 140px }
  .item { position: absolute; right: 12px; bottom: 6px; width: 54px; height: 54px }
</style>
<header><img src="${fileUrl("src/app/assets/icons/calc-192x192.png")}">VGC Multi Calc</header>
<h1><span>${title}</span></h1>
<main>${body}</main>
</html>`
}
