const MIN_TEAMS = 500
const MIN_VOLUME = 0.8
const TOP_SIZE = 30
const MAX_TOP_CHANGES = 6

export function publishProblem(current, previous) {
  if (current.counted < MIN_TEAMS) return `only ${current.counted} teams`
  if (!previous) return null
  if (current.counted < previous.counted * MIN_VOLUME) return `teams dropped from ${previous.counted} to ${current.counted}`

  const before = new Set(previous.usage.slice(0, TOP_SIZE))
  const changes = current.usage.slice(0, TOP_SIZE).filter(name => !before.has(name)).length

  return changes > MAX_TOP_CHANGES ? `${changes} new Pokémon in the top ${TOP_SIZE}` : null
}
