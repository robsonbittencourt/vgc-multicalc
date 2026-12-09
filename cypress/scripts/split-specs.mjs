import { globSync, readFileSync } from "node:fs"

const shard = Number(process.argv[2])
const totalShards = Number(process.argv[3])

if (!Number.isInteger(totalShards) || totalShards < 1 || !Number.isInteger(shard) || shard < 1 || shard > totalShards) {
  console.error("Usage: node cypress/scripts/split-specs.mjs <shard> <totalShards>")
  process.exit(1)
}

const timings = JSON.parse(readFileSync("cypress/spec-timings.json", "utf8"))
const knownTimes = Object.values(timings)
const averageTime = knownTimes.length > 0 ? knownTimes.reduce((sum, time) => sum + time, 0) / knownTimes.length : 1

const specs = globSync("cypress/e2e/**/*.cy.ts")
  .map(spec => ({ spec, time: timings[spec] ?? averageTime }))
  .sort((a, b) => b.time - a.time || a.spec.localeCompare(b.spec))

const shards = Array.from({ length: totalShards }, () => ({ time: 0, specs: [] }))

for (const { spec, time } of specs) {
  const lightest = shards.reduce((best, current) => (current.time < best.time ? current : best))
  lightest.specs.push(spec)
  lightest.time += time
}

const selected = shards[shard - 1]

console.error(`Shard ${shard}/${totalShards}: ${selected.specs.length} specs, ~${Math.round(selected.time)}s`)
process.stdout.write(selected.specs.sort().join(","))
