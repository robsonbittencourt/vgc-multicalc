import { metaChanges } from "./changes.mjs"
import { publishProblem } from "./guard.mjs"
import { ladderData } from "./ladder.mjs"
import { limitlessTeams, updateLimitless } from "./limitless.mjs"
import { buildMeta, usedPokemon } from "./meta.mjs"
import { baseSpecies, createNormalizer } from "./names.mjs"
import { ownTeams } from "./own-teams.mjs"
import { nextPublication, publicationDue } from "./publication.mjs"
import { REGULATIONS } from "./regulations.mjs"
import { renderReport } from "./report.mjs"
import { showdownData } from "./showdown.mjs"

export function metaKey(regulation) {
  return `api/meta/${regulation.toLowerCase()}.json`
}

export async function runMeta({ store, regulation, gameData, now, getLimitless, getJson, getText, warn: log, publishTeams, skipLimitless = false, force = false }) {
  const rules = REGULATIONS[regulation]

  if (!rules) throw new Error(`Regulation ${regulation} has no meta rules`)

  const warnings = []
  const warn = message => {
    warnings.push(message)
    log(message)
  }
  const slug = regulation.toLowerCase()
  const today = new Date(now).toISOString().slice(0, 10)
  const { normalize, unknown } = createNormalizer(gameData)
  const update = skipLimitless ? null : await updateLimitless({ store, get: getLimitless, since: rules.start, now })

  update?.failures.forEach(failure => warn(`Tournament not downloaded: ${failure}`))

  const limitless = await limitlessTeams({ store, regulation, normalize })
  const own = await ownTeams({ store, regulation, normalize })
  const published = await publishedTeams(publishTeams, { limitless: limitless.teams, own }, warn)
  const previous = await store.getJson(`meta/status/${slug}.json`)
  const nextUpdate = nextPublication(new Date(now), rules.start)
  const collected = {
    regulation,
    tournaments: limitless.tournaments,
    newTournaments: update?.downloaded ?? [],
    published,
    own: own.length,
    nextUpdate: nextUpdate.toISOString().slice(0, 10)
  }

  if (!force && !publicationDue({ day: today, start: rules.start, lastPublished: previous?.generatedAt })) return { ...collected, metaPublished: false, warnings }

  const teams = [...limitless.teams, ...own]
  const species = usedPokemon(teams, today).map(({ name }) => gameData.pokemon[baseSpecies(name, gameData)].name)
  const ladder = await ladderData({ store, pokemon: species, day: today, getJson, warn })
  const showdown = await showdownData({ store, regulation, start: rules.start, day: today, normalize: createNormalizer(gameData).normalize, getText })
  const { meta, details } = buildMeta({ teams, ladder, showdown, gameData, regulation, today })
  const status = { generatedAt: today, counted: details.weighted.length, usage: meta.usage, percentages: usagePercentages(details.ranking, meta.usage) }
  const previousMeta = await store.getJson(metaKey(regulation))
  const problem = force ? null : publishProblem(status, previous)
  const result = {
    ...collected,
    metaPublished: true,
    teams: teams.length,
    counted: status.counted,
    showdown: showdown?.month ?? null,
    changes: metaChanges({ meta, status, previousMeta, previousStatus: previous }),
    warnings
  }

  await store.putText(`meta/reports/${slug}${problem ? "-blocked" : ""}.html`, renderReport({ meta, details, teams, ladder, showdown, gameData, limitless, unknown, today }), "text/html; charset=utf-8")

  if (problem) {
    await store.putJson(`meta/blocked/${slug}.json`, meta)

    throw new Error(`Meta not published: ${problem}`)
  }

  await store.putJson(`meta/history/${slug}/${today}.json`, meta)
  await store.putJson(metaKey(regulation), meta, { cacheControl: "public", expires: nextUpdate })
  await store.putJson(`meta/status/${slug}.json`, status)

  return result
}

async function publishedTeams(publish, teams, warn) {
  if (!publish) return null

  try {
    return await publish(teams)
  } catch (error) {
    warn(`Limitless teams not added to the Teams page: ${error.message}`)

    return null
  }
}

function usagePercentages(ranking, usage) {
  const percentages = new Map(ranking.map(({ name, percentage }) => [name, percentage]))

  return Object.fromEntries(usage.map(name => [name, Number(percentages.get(name).toFixed(2))]))
}
