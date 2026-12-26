import { updateLimitless, limitlessTeams } from "../meta/limitless.mjs"
import { createNormalizer } from "../meta/names.mjs"
import { ownTeams } from "../meta/own-teams.mjs"
import { publishLimitlessTeams } from "../meta/publish-limitless.mjs"
import { REGULATIONS } from "../meta/regulations.mjs"
import { createCanonicalizer } from "./canonical.mjs"
import { createDownloads } from "./downloads.mjs"
import { collectEvents, discoverEvents } from "./events.mjs"
import { openLibrary } from "./library.mjs"
import { activeRegulations } from "./regulations.mjs"
import { collectReplicaCodes } from "./replica.mjs"
import { createReport, saveReport } from "./report.mjs"
import { collectVgcPastes } from "./vgcpastes.mjs"

export const STATE_KEY = "collect/state.json"
const MAX_PASTES = 300

export async function collectTeams({ store, pastes, gameData, regulation, now, hasTime, request, pause, getLimitless, refresh }) {
  const today = new Date(now).toISOString().slice(0, 10)
  const state = await store.getJson(STATE_KEY)

  if (!state) throw new Error("The collection has no initial state")

  const regulations = activeRegulations(today)
  const report = createReport(today)
  const downloads = createDownloads({ store, limit: MAX_PASTES, hasTime, request, pause })
  const library = await openLibrary({ store, pastes, regulations: regulations.map(({ id }) => id), owned: state.owned })
  const namesFor = source => createCanonicalizer(gameData, source.note)

  async function step(id, label, work) {
    const source = report.source(id, label)

    try {
      await work(source)
    } catch (error) {
      source.problem(error.message)
    }

    try {
      await library.flush()
    } catch (error) {
      source.problem(error.message)
    }

    await store.putJson(STATE_KEY, state)
  }

  for (const current of regulations) {
    await step("vgcpastes", "VGCPastes", source => collectVgcPastes({ library, state, downloads, names: namesFor(source), regulation: current, today, report: source }))
  }

  await step("events", "Eventos", async source => {
    await discoverEvents({ state, downloads, regulations, today, report: source })
    await collectEvents({ state, library, downloads, names: namesFor(source), today, report: { ...source, source: report.source } })
  })
  await step("replica", "Replica codes", source => collectReplicaCodes({ library, state, downloads, names: namesFor(source), report: source }))

  const limitless = report.source("limitless", "Limitless")

  try {
    Object.assign(limitless, await collectLimitless({ store, pastes, gameData, regulation, now, getLimitless, problem: limitless.problem }))
  } catch (error) {
    limitless.problem(error.message)
  }

  if (library.rewritten().length) await refresh(library.rewritten()).catch(error => report.source("events", "Eventos").problem(`cache não limpo: ${error.message}`))

  const summary = report.summary(state.problems)

  await store.putJson(STATE_KEY, state)
  await saveReport(store, summary)

  return summary
}

async function collectLimitless({ store, pastes, gameData, regulation, now, getLimitless, problem }) {
  const { normalize } = createNormalizer(gameData)
  const update = await updateLimitless({ store, get: getLimitless, since: REGULATIONS[regulation].start, now })

  update.failures.forEach(failure => problem(`torneio não baixado: ${failure}`))

  const { teams } = await limitlessTeams({ store, regulation, normalize })
  const own = await ownTeams({ store, regulation, normalize })
  const published = await publishLimitlessTeams({ store, pastes, regulation, limitless: teams, own })

  return { added: published.teams, tournaments: update.downloaded }
}
