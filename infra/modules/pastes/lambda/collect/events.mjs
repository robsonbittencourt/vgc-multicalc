import { publishEntries } from "./event-teams.mjs"
import { metaVgcEntries } from "./metavgc.mjs"
import { daysBetween } from "./text.mjs"
import { calendarEvents, calendarUrl, CIRCUIT_URL, circuitEntries, circuitEvents, circuitEventUrl, eventEntries, eventUrl, pageTitle } from "./victoryroad-pages.mjs"

const MAX_EVENT_DAYS = 45
const QUIET_DAYS = 14
const META_VGC_AFTER_DAYS = 7
const UPCOMING_DAYS = 30
const WITHOUT_LISTS = /^Global Challenge\b/
const LABELS = { victoryroad: "Victory Road", circuit: "Circuit", metavgc: "MetaVGC" }

export async function discoverEvents({ state, downloads, regulations, today, report }) {
  const calendar = calendarEvents((await downloads.text(calendarUrl(today))) ?? "")
  const circuit = circuitEvents((await downloads.text(CIRCUIT_URL)) ?? "")

  if (!calendar.length) report.problem("o calendário da Victory Road veio vazio ou mudou de formato")
  if (!circuit.length) report.problem("a lista de torneios do Circuit veio vazia ou mudou de formato")

  const active = regulations.map(({ id }) => id)
  const newest = active.at(-1)
  const unknown = calendar.filter(({ regulation, date }) => regulation > newest && daysBetween(today, date) <= UPCOMING_DAYS)

  if (unknown.length) report.problem(`o calendário já tem eventos da ${unknown[0].regulation}, que ainda não está configurada`)

  for (const event of [...calendar, ...circuit]) {
    if (state.events[event.slug]) {
      if (circuit.includes(event)) state.events[event.slug].circuit = true
      if (calendar.includes(event)) state.events[event.slug].calendar = true

      continue
    }

    const age = daysBetween(event.date, today)

    if (age < 1 || age > MAX_EVENT_DAYS || !active.includes(event.regulation) || WITHOUT_LISTS.test(event.name)) continue

    state.events[event.slug] = { ...event, circuit: circuit.includes(event), calendar: calendar.includes(event), openedAt: today, lastNews: today, seen: {} }
    report.note(`evento aberto: ${event.name}`)
  }
}

export async function collectEvents({ state, library, downloads, names, today, report }) {
  const open = Object.values(state.events).filter(({ closedAt }) => !closedAt)

  for (const event of open) {
    try {
      const page = await eventPage(event, downloads, today)
      const news = page ? await publishEntries({ ...page, event, library, downloads, names, report: report.source(page.source, LABELS[page.source]) }) : 0

      if (news) event.lastNews = today
      if (page) event.source = page.source
    } catch (error) {
      report.problem(`${event.name}: ${error.message}`)
      continue
    }

    closeIfDone(event, today, report)
  }
}

async function eventPage(event, downloads, today) {
  const onlyInCircuit = event.circuit && !event.calendar
  const html = onlyInCircuit ? null : await downloads.text(eventUrl(event.slug))
  const title = html ? pageTitle(html) : event.name
  const entries = html ? eventEntries(html) : []

  if (entries.some(({ paste }) => paste)) return { source: "victoryroad", title, entries }

  if (event.circuit) {
    const circuitHtml = await downloads.text(circuitEventUrl(event.slug))

    return circuitHtml ? { source: "circuit", title: pageTitle(circuitHtml), entries: circuitEntries(circuitHtml) } : null
  }

  if (!html || daysBetween(event.date, today) < META_VGC_AFTER_DAYS) return null

  const fromMetaVgc = await metaVgcEntries(title, downloads)

  return fromMetaVgc.length ? { source: "metavgc", title, entries: fromMetaVgc } : null
}

function closeIfDone(event, today, report) {
  const quiet = daysBetween(event.lastNews, today) >= QUIET_DAYS

  if (!quiet && daysBetween(event.date, today) < MAX_EVENT_DAYS) return

  event.closedAt = today

  if (Object.keys(event.seen).length) report.note(`evento fechado: ${event.name}`)
  else report.problem(`${event.name} terminou sem listas de times publicadas`)
}
