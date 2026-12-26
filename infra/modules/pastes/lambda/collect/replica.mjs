import { eventKey } from "./event-names.mjs"
import { PostponedError } from "./downloads.mjs"
import { sameAuthor } from "./library.mjs"
import { lineup, showdownText, vrPasteSets } from "./sets.mjs"
import { REPLICA_URL, replicaEntries } from "./victoryroad-pages.mjs"

export async function collectReplicaCodes({ library, state, downloads, names, report }) {
  const entries = replicaEntries((await downloads.text(REPLICA_URL)) ?? "")

  if (!entries.length) throw new Error("a página de replica codes veio vazia ou mudou de formato")

  for (const entry of entries) {
    const id = `${entry.slug}/${entry.replicaCode}`

    if (state.replica[id]) continue

    const record = teamOf(library, entry)

    if (!record) continue

    try {
      const showdown = record.hasSps ? undefined : await showdownWithSps({ entry, record, downloads, names })

      if (await library.enrich(record, { ...record, replicaCode: entry.replicaCode, showdown })) report.updated++

      state.replica[id] = record.pasteId
    } catch (error) {
      if (error instanceof PostponedError) report.postponed++
      else report.problem(`replica code de ${entry.player}: ${error.message}`)
    }
  }
}

function teamOf(library, entry) {
  const year = entry.slug.match(/^20\d\d/)?.[0]
  const event = eventKey(year && !entry.event.includes(year) ? `${year} ${entry.event}` : entry.event)

  return library.all().find(record => library.isOwned(record) && !record.hidden && record.event && eventKey(record.event) === event && sameAuthor(record, entry) && lineup(record.members.map(({ name }) => name)) === lineup(entry.species))
}

async function showdownWithSps({ entry, record, downloads, names }) {
  const paste = entry.paste && (await downloads.vrpaste(entry.paste))
  const sets = (vrPasteSets(paste) ?? []).map(set => names.set(set, `${entry.event}, ${entry.player}`))

  return sets.some(({ sps }) => sps) && lineup(sets.map(({ species }) => species)) === lineup(record.members.map(({ name }) => name)) ? showdownText(sets) : undefined
}
