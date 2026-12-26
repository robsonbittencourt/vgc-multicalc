export function addTo(counts, key, weight) {
  if (key !== null && key !== undefined) counts.set(key, (counts.get(key) ?? 0) + weight)
}

export function sorted(counts) {
  return [...counts].sort(([firstKey, first], [secondKey, second]) => second - first || `${firstKey}`.localeCompare(`${secondKey}`))
}

export function total(counts) {
  return [...counts.values()].reduce((sum, weight) => sum + weight, 0)
}

export function shares(counts) {
  const sum = total(counts)

  return sorted(counts).map(([name, weight]) => ({ name, percentage: (weight * 100) / sum }))
}
