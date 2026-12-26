import { createHash, randomBytes } from "node:crypto"
import { addToIndex, declaresSps, newPasteId, newTeamToken, removeFromIndex, TEAM_PASTE_CACHE_CONTROL, TEAM_SOURCE, teamIndexEntry, teamTokenHash, updateIndex, validatePaste } from "../core.mjs"
import { inParallel } from "../meta/parallel.mjs"
import { divisionOf, eventKey } from "./event-names.mjs"
import { compareDetail, lineup, parseTeam } from "./sets.mjs"
import { nameKey } from "./text.mjs"

const ENTRIES_PREFIX = "teams/entries/"
const HANDLE = /^[A-Za-z0-9_]{1,15}$/
const OPTIONAL_FIELDS = ["handle", "event", "placement", "replicaCode", "source"]

export function pasteIdOf(identity) {
  const bytes = createHash("sha256").update(identity).digest()
  let position = 0

  return newPasteId(max => bytes.readUInt16BE(2 * position++) % max)
}

export async function openLibrary({ store, pastes, regulations, owned }) {
  const keys = await store.listKeys(ENTRIES_PREFIX)
  const saved = (await inParallel(keys, key => store.getJson(key))).filter(record => record && regulations.includes(record.regulation))
  const records = new Map(saved.map(record => [record.pasteId, record]))
  const changed = new Set()
  const rewritten = new Set()

  for (const regulation of regulations) {
    const { index } = await pastes.getIndex(regulation)
    const listed = new Set(index.map(({ pasteId }) => pasteId))

    saved.filter(record => record.regulation === regulation && record.hidden === listed.has(record.pasteId)).forEach(({ pasteId }) => changed.add(pasteId))
  }

  function isOwned({ pasteId, source }) {
    return Boolean(source || owned[pasteId])
  }

  function codeIsFree(code, pasteId) {
    return ![...records.values()].some(record => record.replicaCode === code && record.pasteId !== pasteId)
  }

  async function save(record, fields, paste) {
    const next = compact({ ...record, ...fields })

    if (!sameContent(record, next)) {
      await pastes.putEntry(next.pasteId, next)
      records.set(next.pasteId, next)
      changed.add(next.pasteId)
    } else if (!paste) return false

    if (paste) {
      await pastes.putPaste(next.pasteId, paste, TEAM_PASTE_CACHE_CONTROL)
      rewritten.add(next.pasteId)
    }

    return true
  }

  async function add(team, identity, origin) {
    const pasteId = pasteIdOf(identity)

    if (records.has(pasteId)) return { pasteId, added: false }

    const replicaCode = team.replicaCode && codeIsFree(team.replicaCode, pasteId) ? team.replicaCode : undefined
    const paste = pasteOf({ name: team.pasteName ?? team.name, showdown: team.showdown }, replicaCode, team.createdAt)
    const record = compact({
      name: team.name,
      player: team.player,
      pasteId,
      regulation: team.regulation,
      members: team.members,
      hasSps: declaresSps(team.showdown),
      createdAt: team.createdAt,
      tokenHash: teamTokenHash(newTeamToken(randomBytes)),
      hidden: false,
      handle: team.handle,
      event: team.event,
      placement: team.placement,
      replicaCode,
      source: team.source
    })

    await pastes.putIfAbsent(pasteId, paste, TEAM_PASTE_CACHE_CONTROL)
    await pastes.putEntryIfAbsent(pasteId, record)
    records.set(pasteId, record)
    changed.add(pasteId)
    if (!team.source) owned[pasteId] = origin

    return { pasteId, added: true }
  }

  async function enrich(record, team, { replace = false } = {}) {
    if (!isOwned(record) || (record.hidden && !replace)) return false

    const paste = await pastes.get(record.pasteId)
    const [current, offered] = [parseTeam(paste.showdown), parseTeam(team.showdown ?? "")]
    const sameTeam = lineup(current.map(({ species }) => species)) === lineup(offered.map(({ species }) => species))
    const detail = compareDetail(offered, current)
    const takesSets = team.showdown && team.showdown !== paste.showdown && (replace ? !sameTeam || detail >= 0 : sameTeam && detail > 0)
    const showdown = takesSets ? team.showdown : paste.showdown
    const offeredCode = team.replicaCode && codeIsFree(team.replicaCode, record.pasteId) ? team.replicaCode : undefined
    const replicaCode = replace ? (offeredCode ?? record.replicaCode) : (record.replicaCode ?? offeredCode)
    const descriptive = replace ? { name: team.name, player: team.player, createdAt: team.createdAt, event: team.event, placement: team.placement, handle: team.handle } : { handle: record.handle ?? realHandle(team) }
    const fields = { ...descriptive, replicaCode, hasSps: declaresSps(showdown), members: replace || (takesSets && record.members.some(({ item }) => !item)) ? team.members : record.members }
    const name = replace ? (team.pasteName ?? team.name) : paste.name
    const nextPaste = takesSets || replicaCode !== paste.replicaCode || name !== paste.name ? pasteOf({ name, showdown }, replicaCode, paste.createdAt) : null

    return save(record, fields, nextPaste)
  }

  function find({ regulation, event, player, handle, placement, members }, excluded = new Set()) {
    if (!event) return null

    const sameEvent = [...records.values()].filter(record => record.regulation === regulation && record.event && eventKey(record.event) === eventKey(event))
    const division = divisionOf(event, placement)
    const species = lineup(members.map(({ name }) => name))

    return (
      sameEvent.find(record => sameAuthor(record, { player, handle })) ??
      sameEvent.find(record => !excluded.has(record.pasteId) && divisionOf(record.event, record.placement) === division && placementKey(record.placement) === placementKey(placement) && lineup(record.members.map(({ name }) => name)) === species) ??
      null
    )
  }

  async function flush() {
    for (const regulation of regulations) {
      const pending = [...changed].map(pasteId => records.get(pasteId)).filter(record => record.regulation === regulation)

      if (!pending.length) continue

      const listed = await updateIndex(pastes, regulation, index => pending.reduce((list, record) => (record.hidden ? removeFromIndex(list, record.pasteId) : addToIndex(list, teamIndexEntry(record))), index))

      if (!listed) throw new Error(`The ${regulation} list kept changing`)

      pending.forEach(({ pasteId }) => changed.delete(pasteId))
    }
  }

  return {
    get: pasteId => records.get(pasteId) ?? null,
    all: () => [...records.values()],
    rewritten: () => [...rewritten],
    setHidden: (record, hidden) => save(record, { hidden }),
    setPlacement: (record, { name, placement }) => (isOwned(record) && !record.hidden ? save(record, { name, placement }) : false),
    isOwned,
    add,
    enrich,
    find,
    flush
  }
}

function realHandle({ handle, player }) {
  return HANDLE.test(handle ?? "") && !nameKey(player).includes(nameKey(handle)) ? handle : undefined
}

export function sameAuthor(record, { player, handle }) {
  return Boolean(handle && nameKey(record.handle) === nameKey(handle)) || nameKey(record.player) === nameKey(player)
}

function placementKey(placement) {
  return nameKey((placement ?? "").replace(/\(.*\)/, ""))
    .replace(/^champion$/, "1st")
    .replace(/^runner up$/, "2nd")
}

function pasteOf({ name, showdown }, replicaCode, createdAt) {
  const { ok, error, paste } = validatePaste(JSON.stringify({ kind: "team", version: 1, useSpsMode: true, name, showdown, ...(replicaCode ? { replicaCode } : {}) }))

  if (!ok) throw new Error(error)

  return { ...paste, source: TEAM_SOURCE, createdAt }
}

function compact(record) {
  return Object.fromEntries(Object.entries(record).filter(([field, value]) => value !== undefined || !OPTIONAL_FIELDS.includes(field)))
}

function sameContent(first, second) {
  const ordered = record => JSON.stringify(Object.entries(record).sort(([fieldA], [fieldB]) => fieldA.localeCompare(fieldB)))

  return ordered(first) === ordered(second)
}
