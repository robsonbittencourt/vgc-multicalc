import { createHash, randomBytes } from "node:crypto"
import { addToIndex, declaresSps, MAX_NAME_LENGTH, newPasteId, newTeamToken, TEAM_PASTE_CACHE_CONTROL, TEAM_SOURCE, teamIndexEntry, teamMembers, teamTokenHash, updateIndex } from "../core.mjs"
import { placementRank } from "../team-list.mjs"
import { LIMITLESS_SOURCE } from "./own-teams.mjs"
import { inParallel } from "./parallel.mjs"
import { teamKey } from "./weights.mjs"

const PUBLISHED_KEY = "meta/limitless/published.json"
const MIN_PLAYERS = 51
const DECORATION = /[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Cf}\u{FE0F}\u{20E3}]/gu

export async function publishLimitlessTeams({ store, pastes, regulation, limitless, own }) {
  const published = (await store.getJson(PUBLISHED_KEY)) ?? {}
  const listed = new Set(own.filter(({ event }) => event).map(team => resultKey({ ...team, placement: placementRank(team.placement) })))
  const teams = limitless.filter(team => team.players >= MIN_PLAYERS && team.placement && !published[tournamentId(team)] && team.members.every(({ base }) => base) && !listed.has(resultKey(team)))

  if (!teams.length) return { tournaments: 0, teams: 0 }

  const events = eventNames(teams, published)
  const records = (await inParallel(teams, team => saveTeam({ pastes, regulation, team, event: events[tournamentId(team)] }))).filter(record => !record.hidden)
  const entries = records.map(teamIndexEntry)

  if (!(await updateIndex(pastes, regulation, index => entriesAdded(index, entries)))) throw new Error("The list of teams kept changing")

  await store.putJson(PUBLISHED_KEY, { ...published, ...events })

  return { tournaments: Object.keys(events).length, teams: records.length }
}

function resultKey(team) {
  const event = plainText(team.event ?? "").toLowerCase()

  return [event.split(" ")[0], event.match(/\d+/g), team.placement, teamKey(team)].join("/")
}

function tournamentId({ id }) {
  return id.split("/")[0]
}

function eventNames(teams, published) {
  const used = new Set(Object.values(published).map(name => name.toLowerCase()))
  const events = {}

  teams.forEach(team => {
    const id = tournamentId(team)

    if (events[id]) return

    const name = plainText(team.event)

    events[id] = used.has(name.toLowerCase()) ? `${name} (${team.date})` : name
    used.add(events[id].toLowerCase())
  })

  return events
}

function plainText(text) {
  return text.normalize("NFKC").replace(DECORATION, " ").replace(/\s+/g, " ").trim()
}

async function saveTeam({ pastes, regulation, team, event }) {
  const pasteId = limitlessPasteId(team.id)
  const player = plainText(team.playerName) || team.player
  const name = teamName(player, event, team.placement)
  const createdAt = `${team.date}T00:00:00.000Z`
  const showdown = team.members.map(showdownSet).join("\n\n")
  const record = {
    name,
    player,
    event,
    placement: placementLabel(team.placement),
    pasteId,
    regulation,
    members: teamMembers(showdown),
    hasSps: declaresSps(showdown),
    createdAt,
    tokenHash: teamTokenHash(newTeamToken(randomBytes)),
    hidden: false,
    source: LIMITLESS_SOURCE
  }

  await pastes.putIfAbsent(pasteId, { kind: "team", version: 1, useSpsMode: true, showdown, name, source: TEAM_SOURCE, createdAt }, TEAM_PASTE_CACHE_CONTROL)

  return (await pastes.putEntryIfAbsent(pasteId, record)) ? record : pastes.getEntry(pasteId)
}

export function limitlessPasteId(teamId) {
  const bytes = createHash("sha256").update(teamId).digest()
  let position = 0

  return newPasteId(max => bytes.readUInt16BE(2 * position++) % max)
}

function showdownSet({ base, item, ability, nature, moves }) {
  return [item ? `${base} @ ${item}` : base, ...(ability ? [`Ability: ${ability}`] : []), "Level: 50", ...(nature ? [`${nature} Nature`] : []), ...moves.map(move => `- ${move}`)].join("\n")
}

function teamName(player, event, placement) {
  const name = `${player}'s ${event} ${resultLabel(placement)} Team`

  return name.length > MAX_NAME_LENGTH ? `${player}'s ${resultLabel(placement)} Team`.slice(0, MAX_NAME_LENGTH) : name
}

function resultLabel(placement) {
  if (placement === 1) return "Champion"
  if (placement === 2) return "Runner Up"

  return `Top ${2 ** Math.ceil(Math.log2(placement))}`
}

function placementLabel(placement) {
  if (placement === 1) return "Champion"

  const lastTwo = placement % 100
  const suffix = lastTwo >= 11 && lastTwo <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[placement % 10] ?? "th")

  return `${placement}${suffix}`
}

function entriesAdded(index, entries) {
  return entries.reduce(addToIndex, index)
}
