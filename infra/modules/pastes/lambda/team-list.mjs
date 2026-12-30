export const TEAM_LIST_VERSION = 1
export const OPENING_TEAMS = 100
const WEEK_MS = 7 * 86400000
const RECENT_TEAMS = 3
const RECENT_EVENTS = 4
const NONE = -1
const PLAYER = "{player}"
const EVENT = "{event}"
const NAMED_PLACEMENTS = { champion: 1, "runner up": 2 }
const OFFICIAL_EVENT = /\b(worlds?|international|regional|global challenge|laic|naic|euic|ocic|spe|pbl)\b/
const VR_CHALLENGE = /\bvr \w+ challenge\b/
const EVENT_TIERS = { official: 0, vrChallenge: 1, other: 2 }
const DIVISION = /\((seniors?|juniors?)\)/
const DIVISION_ORDER = { senior: 1, seniors: 1, junior: 2, juniors: 2 }
const DIVISION_SUFFIX = /\s*\((seniors?|juniors?)\)\s*$/i
export function isSubmittedTeam(team) {
  return !team.origin
}
export function eventKey(event) {
  return searchable(event).replace(/\s+/g, " ")
}
export function searchable(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
}
export function placementRank(placement) {
  const text = searchable(placement ?? "")
    .replace(/\(.*\)/, "")
    .trim()
  if (NAMED_PLACEMENTS[text]) return NAMED_PLACEMENTS[text]
  const match = text.match(/^(?:top )?(\d+)(?:st|nd|rd|th)?$/)
  return match ? Number(match[1]) : undefined
}
export function communityTeamEvents(teams) {
  return uniqueEvents(teams, team => eventKey(team.event))
}
export function recentCommunityTeamEvents(teams, limit) {
  return uniqueEvents(teams, eventGroup).slice(0, limit)
}
function uniqueEvents(teams, key) {
  const events = new Map()
  teams.forEach(team => {
    if (team.event && !events.has(key(team))) events.set(key(team), team.event.trim())
  })
  return [...events.values()]
}
export function sortCommunityTeams(teams) {
  const eventDates = eventDays(teams)
  return teams
    .map(team => ({ team, weight: eventWeight(team), group: eventGroup(team), day: eventDates.get(eventGroup(team)), tier: eventTier(team), division: divisionWeight(team), rank: sortRank(team), submitted: Number(isSubmittedTeam(team)) }))
    .sort(
      (first, second) =>
        first.weight - second.weight ||
        compareText(second.day, first.day) ||
        first.tier - second.tier ||
        first.group.localeCompare(second.group) ||
        first.division - second.division ||
        first.rank - second.rank ||
        first.submitted - second.submitted ||
        compareText(second.team.date, first.team.date) ||
        compareText(first.team.pasteId, second.team.pasteId)
    )
    .map(({ team }) => team)
}
function compareText(first, second) {
  if (first === second) return 0
  return first < second ? -1 : 1
}
function eventDays(teams) {
  const counts = new Map()
  teams.forEach(team => {
    const days = counts.get(eventGroup(team)) ?? new Map()
    const day = team.date.slice(0, 10)
    days.set(day, (days.get(day) ?? 0) + 1)
    counts.set(eventGroup(team), days)
  })
  return new Map([...counts].map(([group, days]) => [group, [...days].sort(([dayA, countA], [dayB, countB]) => countB - countA || dayB.localeCompare(dayA))[0][0]]))
}
function eventWeight(team) {
  return eventTier(team) === EVENT_TIERS.other ? 1 : 0
}
function eventTier(team) {
  if (team.origin === "limitless") return EVENT_TIERS.other
  const event = searchable(team.event ?? "")
  if (OFFICIAL_EVENT.test(event)) return EVENT_TIERS.official
  if (VR_CHALLENGE.test(event)) return EVENT_TIERS.vrChallenge
  return EVENT_TIERS.other
}
function eventGroup(team) {
  const event = eventKey((team.event ?? "").replace(DIVISION_SUFFIX, ""))
  return event ? `event:${event}` : `team:${team.id}`
}
function sortRank(team) {
  return placementRank(team.placement) ?? Infinity
}
function divisionWeight(team) {
  const division = searchable([team.event, team.placement].join(" ")).match(DIVISION)?.[1]
  return division ? DIVISION_ORDER[division] : 0
}
export function communityTeamPokemon(teams, megaOf) {
  const uses = new Map()
  teams.forEach(team => new Set(team.members.flatMap(member => [member.name, megaOf(member) ?? member.name])).forEach(name => uses.set(name, (uses.get(name) ?? 0) + 1)))
  return [...uses.entries()].sort(([nameA, usesA], [nameB, usesB]) => usesB - usesA || nameA.localeCompare(nameB)).map(([name]) => name)
}
export function teamFacets(teams, megaOf) {
  return {
    events: communityTeamEvents(teams),
    pokemon: communityTeamPokemon(teams, megaOf),
    recentEvents: recentCommunityTeamEvents(teams, RECENT_EVENTS),
    recentTeams: teams
      .filter(isSubmittedTeam)
      .sort((first, second) => second.date.localeCompare(first.date))
      .slice(0, RECENT_TEAMS)
  }
}
export function teamsByWeek(teams) {
  const weeks = new Map()
  teams.forEach(team => {
    const week = Math.floor(Date.parse(team.date) / WEEK_MS)
    const weekTeams = weeks.get(week)
    if (weekTeams) weekTeams.push(team)
    else weeks.set(week, [team])
  })
  return [...weeks.entries()].sort(([first], [second]) => second - first).map(([, weekTeams]) => weekTeams.sort((first, second) => compareText(first.pasteId, second.pasteId)))
}
export function packOpeningTeams(regulation, teams, megaOf, parts) {
  const facets = teamFacets(teams, megaOf)
  return { ...facets, ...(parts ? { parts } : {}), version: TEAM_LIST_VERSION, total: teams.length, teams: packTeams(regulation, teams.slice(0, OPENING_TEAMS)), recentTeams: packTeams(regulation, facets.recentTeams) }
}
export function unpackOpeningTeams({ version: _version, parts: _parts, ...opening }) {
  return { ...opening, teams: unpackTeams(opening.teams), recentTeams: unpackTeams(opening.recentTeams) }
}
export function packTeams(regulation, teams) {
  const descriptions = dictionary()
  const events = dictionary()
  const placements = dictionary()
  const dates = dictionary()
  const origins = dictionary()
  const members = dictionary()
  const rows = teams.map(team => {
    const template = descriptionTemplate(team)
    const row = [
      team.pasteId,
      template === undefined ? team.description : descriptions.indexOf(template),
      team.player,
      events.indexOf(team.event),
      placements.indexOf(team.placement),
      dates.indexOf(team.date),
      origins.indexOf(team.origin),
      team.hasSps ? 1 : 0,
      team.members.map(({ name, item }) => members.indexOf(JSON.stringify(item ? [name, item] : [name])))
    ]
    if (team.handle || team.replicaCode) row.push(team.handle ?? "")
    if (team.replicaCode) row.push(team.replicaCode)
    return row
  })
  return {
    version: TEAM_LIST_VERSION,
    regulation,
    descriptions: descriptions.values(),
    events: events.values(),
    placements: placements.values(),
    dates: dates.values(),
    origins: origins.values(),
    members: members.values().map(member => JSON.parse(member)),
    teams: rows
  }
}
function dictionary() {
  const positions = new Map()
  return {
    indexOf(value) {
      if (value === undefined) return NONE
      if (!positions.has(value)) positions.set(value, positions.size)
      return positions.get(value)
    },
    values: () => [...positions.keys()]
  }
}
function descriptionTemplate({ description, player, event }) {
  const withoutEvent = event ? description.split(event).join(EVENT) : description
  const template = withoutEvent.split(player).join(PLAYER)
  return filledDescription(template, player, event) === description ? template : undefined
}
function filledDescription(template, player, event = "") {
  return template.split(PLAYER).join(player).split(EVENT).join(event)
}
export function unpackTeams(packed) {
  const members = packed.members.map(([name, item]) => (item ? { name, item } : { name }))
  return packed.teams.map(([pasteId, description, player, eventIndex, placementIndex, date, originIndex, hasSps, memberIndexes, handle, replicaCode]) => {
    const event = packed.events[eventIndex]
    const placement = packed.placements[placementIndex]
    const origin = packed.origins[originIndex]
    return {
      id: pasteId,
      pasteId,
      description: typeof description === "string" ? description : filledDescription(packed.descriptions[description], player, event),
      player,
      regulation: packed.regulation,
      date: packed.dates[date],
      hasSps: hasSps === 1,
      members: memberIndexes.map(index => members[index]),
      ...(handle ? { handle } : {}),
      ...(event ? { event } : {}),
      ...(placement ? { placement } : {}),
      ...(replicaCode ? { replicaCode } : {}),
      ...(origin ? { origin } : {})
    }
  })
}
