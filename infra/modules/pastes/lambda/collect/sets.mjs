const STATS = { HP: "hp", Atk: "atk", Def: "def", SpA: "spa", SpD: "spd", Spe: "spe" }
const SHOWDOWN_NAMES = { "Aegislash-Shield": "Aegislash", "Aegislash-Blade": "Aegislash" }
const MAX_SP = 32
const MAX_SP_TOTAL = 66
const MAX_EV = 252
const MAX_EV_TOTAL = 510

export function parseTeam(showdown) {
  return showdown
    .replace(/\r/g, "")
    .split(/\n\s*\n/)
    .map(block => block.trim())
    .filter(Boolean)
    .map(parseSet)
}

function parseSet(block) {
  const [header, ...lines] = block.split("\n").map(line => line.trim())
  const [, identity, item] = header.match(/^(.*?)(?:\s+@\s+(.*))?$/)
  const name = identity.replace(/\s*\((M|F|N)\)$/, "").trim()
  const set = { species: name.match(/\(([^()]+)\)$/)?.[1] ?? name, item, moves: [] }

  lines.forEach(line => {
    if (line.startsWith("Ability:")) set.ability = line.slice(8).trim()
    else if (line.startsWith("EVs:")) set.sps = statPoints(parseStats(line.slice(4)))
    else if (line.endsWith(" Nature")) set.nature = line.slice(0, -7).trim()
    else if (line.startsWith("-")) set.moves.push(line.slice(1).trim())
  })

  return set
}

function parseStats(text) {
  return Object.fromEntries(
    text.split("/").map(part => {
      const [value, label] = part.trim().split(/\s+/)

      return [STATS[label], Number(value)]
    })
  )
}

export function statPoints(stats) {
  const values = Object.values(stats ?? {})
  const total = values.reduce((sum, value) => sum + value, 0)
  const highest = Math.max(0, ...values)

  if (!total || Object.keys(stats).some(stat => !Object.values(STATS).includes(stat))) return undefined
  if (highest <= MAX_SP && total <= MAX_SP_TOTAL) return stats
  if (highest <= MAX_EV && total <= MAX_EV_TOTAL) return Object.fromEntries(Object.entries(stats).map(([stat, evs]) => [stat, evsToSps(evs)]))

  return undefined
}

function evsToSps(evs) {
  return evs < 4 ? 0 : Math.floor((evs - 4) / 8) + 1
}

export function vrPasteSets(paste) {
  return paste?.teams?.map(({ species, item, ability, nature, moves, evs }) => ({ species, item, ability, nature, moves: moves ?? [], sps: statPoints(evs) }))
}

export function showdownText(sets) {
  return sets.map(showdownSet).join("\n")
}

function showdownSet({ species, item, ability, sps, nature, moves }) {
  const name = SHOWDOWN_NAMES[species] ?? species
  const points = Object.entries(STATS)
    .filter(([, stat]) => sps?.[stat] > 0)
    .map(([label, stat]) => `${sps[stat]} ${label}`)
  const lines = [item ? `${name} @ ${item}` : name, ...(ability ? [`Ability: ${ability}`] : []), "Level: 50", ...(points.length ? [`EVs: ${points.join(" / ")}`] : []), ...(nature ? [`${nature} Nature`] : []), ...moves.map(move => `- ${move}`)]

  return `${lines.join("\n")}\n`
}

export function compareDetail(first, second) {
  const [before, after] = [detail(first), detail(second)]
  const difference = before.findIndex((value, index) => value !== after[index])

  return difference < 0 ? 0 : before[difference] - after[difference]
}

function detail(sets) {
  const count = test => sets.filter(test).length

  return [count(({ sps }) => sps), count(({ nature }) => nature), sets.reduce((sum, { moves }) => sum + moves.length, 0), count(({ ability }) => ability), count(({ item }) => item)]
}

export function lineup(names) {
  return names
    .map(
      name =>
        name
          .normalize("NFD")
          .toLowerCase()
          .split(/[^a-z0-9\u0300-\u036f]+/)[0]
    )
    .sort()
    .join(",")
}
