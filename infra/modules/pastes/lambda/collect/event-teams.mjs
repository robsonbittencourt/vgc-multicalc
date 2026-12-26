import { MAX_NAME_LENGTH, sha256Hex, teamMembers } from "../core.mjs"
import { LIMITLESS_SOURCE } from "../meta/own-teams.mjs"
import { EVENT_NAMES, TEAM_CORRECTIONS } from "./corrections.mjs"
import { PostponedError } from "./downloads.mjs"
import { eventKey, eventName } from "./event-names.mjs"
import { sameAuthor } from "./library.mjs"
import { showdownText, vrPasteSets } from "./sets.mjs"
import { daysBetween, nameKey } from "./text.mjs"

const TEAM_SIZE = 6
const NEARBY_DAYS = 3
const MIN_SHARED_PLAYERS = 3
const MIN_SHARED_SHARE = 0.5
const RESULTS = [
  [1, "Champion"],
  [2, "Runner Up"],
  [4, "Top 4"],
  [8, "Top 8"],
  [16, "Top 16"],
  [32, "Top 32"],
  [64, "Top 64"]
]

export async function publishEntries({ title, entries, event, source, library, downloads, names, report }) {
  const name = publishedName({ title, entries, event, library, report })
  const claimed = new Set(
    library
      .all()
      .filter(record => record.event && eventKey(record.event) === eventKey(name) && entries.some(entry => sameAuthor(record, entry)))
      .map(({ pasteId }) => pasteId)
  )
  const day = eventDay({ library, name, event })
  let news = 0

  for (const listed of entries) {
    const entry = { ...listed, ...TEAM_CORRECTIONS[`${event.slug}/${listed.division}-${listed.rank}`] }
    const id = `${entry.division}/${nameKey(entry.player)}`
    const fingerprint = sha256Hex(JSON.stringify([source, entry]))

    if (event.seen[id]?.fingerprint === fingerprint) continue

    try {
      const sets = entry.sets ?? vrPasteSets(entry.paste && (await downloads.vrpaste(entry.paste)))

      if (sets?.length !== TEAM_SIZE) continue

      const where = `${name}, ${entry.player}`
      const team = submission({ entry, name, day, regulation: event.regulation, sets: sets.map(set => names.set(set, where)) })
      const outcome = await publish({ team, entry, id, event, claimed, source, library })

      if (outcome.kind) {
        report[outcome.kind]++
        news++
      }

      event.seen[id] = { fingerprint, pasteId: outcome.pasteId, ...(entry.paste ? { paste: entry.paste } : {}) }
      claimed.add(outcome.pasteId)
    } catch (error) {
      if (error instanceof PostponedError) report.postponed++
      else report.problem(`${name}, ${entry.player}: ${error.message}`)
    }
  }

  return news
}

async function publish({ team, entry, id, event, claimed, source, library }) {
  const samePaste = entry.paste && Object.values(event.seen).find(({ paste }) => paste === entry.paste)
  const match = library.get(event.seen[id]?.pasteId ?? samePaste?.pasteId) ?? library.find(team, claimed)

  if (!match) {
    const { pasteId, added } = await library.add(team, `event/${event.slug}/${id}`, source)

    return { pasteId, kind: added ? "added" : null }
  }

  const enriched = await library.enrich(match, team)
  const current = library.get(match.pasteId)
  const moved = event.seen[id] && !current.source && current.placement !== team.placement && (await library.setPlacement(current, team))

  return { pasteId: match.pasteId, kind: enriched || moved ? "updated" : null }
}

function submission({ entry, name, day, regulation, sets }) {
  const event = entry.label ? `${name} (${entry.label})` : name
  const author = entry.handle ?? entry.player
  const fullName = `${author}'s ${event} ${RESULTS.find(([limit]) => entry.rank <= limit)[1]} Team`
  const showdown = showdownText(sets)

  return {
    name: fullName.length > MAX_NAME_LENGTH ? `${author}'s ${event} Team`.slice(0, MAX_NAME_LENGTH) : fullName,
    player: entry.player,
    handle: entry.handle,
    regulation,
    event,
    placement: placementOf(entry.rank),
    replicaCode: entry.replicaCode,
    createdAt: `${day}T12:00:00.000Z`,
    members: teamMembers(showdown),
    showdown
  }
}

function placementOf(rank) {
  if (rank === 1) return "Champion"

  const lastTwo = rank % 100
  const suffix = lastTwo >= 11 && lastTwo <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[rank % 10] ?? "th")

  return `${rank}${suffix}`
}

function publishedName({ title, entries, event, library, report }) {
  if (event.publishedName) return event.publishedName

  const name = eventName(title, EVENT_NAMES)
  const others = library.all().filter(record => record.event && record.source !== LIMITLESS_SOURCE && record.regulation === event.regulation && Math.abs(daysBetween(record.createdAt.slice(0, 10), event.date)) <= NEARBY_DAYS)

  if (others.some(record => eventKey(record.event) === eventKey(name))) return name

  const sameEvent = [...Map.groupBy(others, record => eventKey(record.event)).values()].find(records => {
    const shared = records.filter(record => entries.some(entry => sameAuthor(record, entry))).length

    return shared >= MIN_SHARED_PLAYERS && shared >= records.length * MIN_SHARED_SHARE
  })

  if (!sameEvent) return name

  event.publishedName = sameEvent[0].event.replace(/\s*\((seniors?|juniors?)\)$/i, "")
  report.note(`"${name}" já estava na lista como "${event.publishedName}"`)

  return event.publishedName
}

function eventDay({ library, name, event }) {
  const days = library
    .all()
    .filter(record => record.regulation === event.regulation && record.event && record.source !== LIMITLESS_SOURCE && eventKey(record.event) === eventKey(name))
    .map(({ createdAt }) => createdAt.slice(0, 10))

  return days.sort().at(-1) ?? event.date
}
