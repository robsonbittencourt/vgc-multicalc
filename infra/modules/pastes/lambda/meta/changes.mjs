const META_SIZE = 50
const TOP_SIZE = 10
const MIN_POSITIONS = 3
const MAX_MOVERS = 10
const SET_PARTS = ["items", "moves", "nature", "sps"]

export function metaChanges({ meta, status, previousMeta, previousStatus }) {
  const before = previousMeta?.usage ?? []
  const positionsBefore = new Map(before.map((name, index) => [name, index + 1]))
  const top = meta.usage.slice(0, TOP_SIZE).map((name, index) => ({
    name,
    position: index + 1,
    before: positionsBefore.get(name) ?? null,
    percentage: status.percentages[name],
    percentageBefore: previousStatus?.percentages?.[name] ?? null
  }))

  if (!previousMeta) return { top, first: true }

  const metaNow = meta.usage.slice(0, META_SIZE)
  const metaBefore = before.slice(0, META_SIZE)
  const movers = metaNow
    .map((name, index) => ({ name, position: index + 1, before: positionsBefore.get(name) ?? null }))
    .filter(({ position, before: old }) => old && Math.abs(position - old) >= MIN_POSITIONS)
    .sort((first, second) => Math.abs(second.position - second.before) - Math.abs(first.position - first.before))
    .slice(0, MAX_MOVERS)

  return {
    top,
    first: false,
    previousDay: previousStatus?.generatedAt ?? previousMeta.generatedAt,
    countedBefore: previousStatus?.counted ?? null,
    enteredMeta: missingFrom(metaNow, metaBefore),
    leftMeta: missingFrom(metaBefore, metaNow),
    enteredList: missingFrom(meta.usage, before),
    leftList: missingFrom(before, meta.usage),
    movers,
    sets: metaNow.map(name => ({ name, parts: changedParts(meta.sets[name], previousMeta.sets[name]) })).filter(({ parts }) => parts.length > 0)
  }
}

function missingFrom(names, others) {
  return names.filter(name => !others.includes(name))
}

function changedParts(current, previous) {
  if (!current || !previous) return []

  return SET_PARTS.filter(part => {
    if (part === "items") return current.items[0] !== previous.items[0]
    if (part === "moves") return [...current.moves].sort().join() !== [...previous.moves].sort().join()

    return JSON.stringify(current[part]) !== JSON.stringify(previous[part])
  })
}
