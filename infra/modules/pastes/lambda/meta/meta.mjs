import { toId } from "./names.mjs"
import { defaultSet, metaMovesAndItems, MIN_USES } from "./sets.mjs"
import { speedStatistics } from "./speed.mjs"
import { addTo } from "./tally.mjs"
import { pokemonTally, usageRanking } from "./usage.mjs"
import { weighTeams } from "./weights.mjs"

export const USAGE_SIZE = 125

export function usedPokemon(teams, today) {
  return usageRanking(weighTeams(teams, today)).filter(({ uses }) => uses >= MIN_USES)
}

export function buildMeta({ teams, ladder, showdown = null, gameData, regulation, today }) {
  const weighted = weighTeams(teams, today)
  const ranking = usageRanking(weighted)
  const tally = pokemonTally(weighted)
  const samples = spSamples(teams)
  const reliable = ranking.filter(({ uses }) => uses >= MIN_USES)
  const forms = [...new Set([...reliable.map(({ name }) => name), ...reliable.map(({ name }) => tally.get(name).base)])]
  const meta = { regulation, generatedAt: today, usage: reliable.slice(0, USAGE_SIZE).map(({ name }) => name), sets: {}, metaMoves: {}, speed: {} }
  const evidence = {}

  forms.forEach(form => {
    const own = tally.get(form)
    const source = own?.uses >= MIN_USES ? own : baseFromMegas(form, tally)
    const megas = relatedForms(form, tally)
    const setForm = source === own ? form : source.mainForm
    const formSamples = samples.filter(sample => sample.form === setForm)
    const speedSamples = samples.filter(sample => megas.includes(sample.form))
    const ladderPokemon = ladder.pokemon[toId(source.base)]
    const result = defaultSet({ form, pokemon: source, samples: formSamples, ladder: ladderPokemon, showdown: showdown?.pokemon[setForm] ?? [], gameData })
    const natures = merged(megas.map(name => tally.get(name).natures))

    if (result) {
      meta.sets[form] = result.set
      evidence[form] = { ...result.evidence, speedSets: speedSamples.length }
    }

    meta.metaMoves[form] = metaMovesAndItems(source)
    meta.speed[form] = speedStatistics({
      baseSpeed: gameData.pokemon[toId(form)].baseSpeed,
      natures,
      items: own?.uses >= MIN_USES || form !== source.base ? merged(megas.map(name => tally.get(name).items)) : source.items,
      samples: speedSamples,
      ladder: ladderPokemon,
      showdown: megas.flatMap(name => showdown?.pokemon[name] ?? []),
      gameData,
      referenceDate: today
    })
  })

  return { meta, details: { weighted, ranking, tally, evidence } }
}

function spSamples(teams) {
  return teams.filter(({ source }) => source === "own").flatMap(({ members }) => members.filter(({ sps, nature, base }) => sps && nature && base))
}

function relatedForms(form, tally) {
  return [...tally].filter(([name, { base }]) => name === form || base === form).map(([name]) => name)
}

function baseFromMegas(form, tally) {
  const [mainForm, mega] = [...tally].filter(([name, { base }]) => base === form && name !== form).sort(([, first], [, second]) => second.weight - first.weight)[0]
  const stones = merged([...tally].filter(([name, { base }]) => base === form && name !== form).map(([, { items }]) => items))

  return { ...mega, mainForm, items: stones }
}

function merged(tallies) {
  const result = new Map()

  tallies.forEach(counts => counts.forEach((weight, name) => addTo(result, name, weight)))

  return result
}
