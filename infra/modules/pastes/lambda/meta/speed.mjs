import { toId } from "./names.mjs"
import { addTo, sorted, total } from "./tally.mjs"

const LADDER_SETS = 8
const SHOWDOWN_SETS = 30
const MAX_TIERS = 3
const MIN_TIER_PERCENTAGE = 10
const MIN_SCARF_PERCENTAGE = 5
const MAX_SPS = 32
const MAX_LOWERED_SPEED = 4
const NATURE_FACTORS = { faster: 110, neutral: 100, slower: 90 }
const CHOICE_SCARF = "Choice Scarf"

export function speedValue(baseSpeed, group, sps) {
  return Math.floor(((baseSpeed + 20 + sps) * NATURE_FACTORS[group]) / 100)
}

function natureGroup(nature, gameData) {
  const { plus, minus } = gameData.natures[toId(nature)]

  if (plus === minus) return "neutral"
  if (plus === "spe") return "faster"
  if (minus === "spe") return "slower"

  return "neutral"
}

function shareOf(counts) {
  const sum = total(counts)

  return new Map([...counts].map(([key, weight]) => [key, weight / sum]))
}

export function speedDistribution({ natures, samples, ladder, showdown = [], showdownSets = SHOWDOWN_SETS, gameData }) {
  const groups = new Map()
  const ladderSps = new Map()

  natures.forEach((weight, nature) => addTo(groups, natureGroup(nature, gameData), weight))
  ladder?.spreads.forEach(({ sps, percentage }) => addTo(ladderSps, sps.spe, percentage))

  const ownSps = speedSpsByGroup(samples, gameData)
  const showdownSps = speedSpsByGroup(showdown, gameData)
  const distribution = []

  shareOf(groups).forEach((groupShare, group) => {
    const ladderGroup = group === "slower" ? new Map([...ladderSps].filter(([sps]) => sps <= MAX_LOWERED_SPEED)) : ladderSps
    const sources = [
      { counts: ownSps[group], sets: total(ownSps[group]) },
      { counts: ladderGroup, sets: ladderGroup.size ? LADDER_SETS : 0 },
      { counts: showdownSps[group], sets: Math.min(showdownSets, total(showdownSps[group])) }
    ].filter(({ sets }) => sets > 0)

    if (!sources.length && group === "slower") sources.push({ counts: new Map([[0, 1]]), sets: 1 })

    const allSets = sources.reduce((sum, { sets }) => sum + sets, 0)
    const blended = new Map()

    sources.forEach(({ counts, sets }) => shareOf(counts).forEach((share, sps) => addTo(blended, sps, (share * sets) / allSets)))
    blended.forEach((share, sps) => distribution.push({ group, sps, share: groupShare * share }))
  })

  return distribution
}

function speedSpsByGroup(sets, gameData) {
  const groups = { faster: new Map(), neutral: new Map(), slower: new Map() }

  sets.forEach(({ nature, sps, count = 1 }) => addTo(groups[natureGroup(nature, gameData)], sps.spe, count))

  return groups
}

export function speedStatistics({ baseSpeed, natures, items, samples, ladder, showdown, gameData, referenceDate }) {
  const speeds = new Map()

  speedDistribution({ natures, samples, ladder, showdown, gameData }).forEach(({ group, sps, share }) => {
    const speed = speedValue(baseSpeed, group, sps)
    const entry = speeds.get(speed) ?? { speed, share: 0, main: { share: 0 } }

    entry.share += share
    if (share > entry.main.share) entry.main = { group, sps, share }
    speeds.set(speed, entry)
  })

  const ordered = [...speeds.values()].sort((first, second) => first.speed - second.speed)
  const covered = ordered.reduce((sum, { share }) => sum + share, 0)
  let accumulated = 0

  ordered.forEach(entry => {
    accumulated += entry.share
    entry.percentile = Math.round((accumulated * 100) / covered)
    entry.percentage = Math.round((entry.share * 100) / covered)
  })

  const statistics = [...ordered]
    .sort((first, second) => second.share - first.share)
    .slice(0, MAX_TIERS)
    .filter(({ percentage }) => percentage > MIN_TIER_PERCENTAGE)
    .sort((first, second) => first.speed - second.speed)
    .map(({ speed, percentile, percentage, main }) => ({ type: "usage", speed, percentile, percentage, speedSp: main.sps, nature: mainNature(natures, main.group, gameData) }))

  const scarfPercentage = Math.round(((items.get(CHOICE_SCARF) ?? 0) * 100) / total(items)) || 0
  const maxSpeedWithNature = speedValue(baseSpeed, "faster", MAX_SPS)

  if (scarfPercentage >= MIN_SCARF_PERCENTAGE) statistics.push({ type: "scarf", speed: Math.floor(maxSpeedWithNature * 1.5), percentile: 100, percentage: scarfPercentage, speedSp: MAX_SPS, nature: "" })

  return {
    referenceDate,
    baseSpeed,
    minSpeed: speedValue(baseSpeed, "neutral", 0),
    maxSpeed: speedValue(baseSpeed, "neutral", MAX_SPS),
    minSpeedWithIvZero: Math.floor(((baseSpeed + 5) * 90) / 100),
    minSpeedWithNegativeNature: speedValue(baseSpeed, "slower", 0),
    maxSpeedWithNature,
    choiceScarfPercentage: scarfPercentage,
    choiceScarfIsMoreUsed: sorted(items)[0]?.[0] === CHOICE_SCARF,
    boosterEnergyPercentage: 0,
    boosterEnergyIsMoreUsed: false,
    statistics
  }
}

function mainNature(natures, group, gameData) {
  return sorted(natures).find(([nature]) => natureGroup(nature, gameData) === group)[0]
}
