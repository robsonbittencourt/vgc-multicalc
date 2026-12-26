import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { buildMeta } from "../lambda/meta/meta.mjs"
import { gameData, member, spread, team } from "./fixtures/meta-game-data.mjs"

const today = "2026-12-26"
const mega = overrides => member({ form: "Charizard-Mega-Y", item: "Charizardite Y", nature: "Modest", ...overrides })
const teamsOf = (count, prefix, ...members) => Array.from({ length: count }, (_, index) => team({ player: `${prefix}${index}` }, ...members))
const ownTeams = (count, prefix, pokemon) => teamsOf(count, prefix, pokemon).map(current => ({ ...current, source: "own", event: null }))
const slowLadder = { ranking: [], pokemon: { charizard: { spreads: [{ percentage: 30, sps: spread(32, 0, 2, 32, 0, 0) }] } } }
const build = (teams, ladder = { ranking: [], pokemon: {} }) => buildMeta({ teams, ladder, gameData, regulation: "M-D", today }).meta

describe("buildMeta", () => {
  it("should order the forms by weighted usage and leave out those with few uses", () => {
    const clefable = member({ base: "Clefable", form: "Clefable", ability: "Magic Guard", nature: "Bold" })
    const aegislash = member({ base: "Aegislash-Shield", form: "Aegislash-Shield" })

    const result = build([...teamsOf(12, "a", mega()), ...teamsOf(20, "b", clefable), ...teamsOf(9, "c", aegislash)])

    assert.deepEqual(result.usage, ["Clefable", "Charizard-Mega-Y"])
    assert.deepEqual(Object.keys(result.sets), ["Clefable", "Charizard-Mega-Y", "Charizard"])
  })

  it("should use a real combination of moves with the main item and the Mega ability", () => {
    const main = ["Heat Wave", "Protect", "Solar Beam", "Tailwind"]
    const other = ["Heat Wave", "Protect", "Solar Beam", "Weather Ball"]
    const another = ["Heat Wave", "Protect", "Weather Ball", "Tailwind"]

    const result = build([...teamsOf(5, "a", mega({ moves: main })), ...teamsOf(4, "b", mega({ moves: other })), ...teamsOf(4, "c", mega({ moves: another }))], slowLadder)

    assert.partialDeepStrictEqual(result.sets["Charizard-Mega-Y"], { ability: "Drought", nature: "Modest", items: ["Charizardite Y"], moves: ["Solar Beam", "Heat Wave", "Protect", "Tailwind"] })
  })

  it("should give the base form the set of its Mega, with its own ability", () => {
    const result = build(teamsOf(10, "a", mega()), slowLadder)

    assert.partialDeepStrictEqual(result.sets.Charizard, { ability: "Blaze", items: ["Charizardite Y"], nature: "Modest" })
  })

  it("should prefer the spread repeated in our teams with the chosen nature", () => {
    const ours = spread(20, 0, 32, 1, 0, 13)
    const ladder = { ranking: [], pokemon: { charizard: { spreads: [{ percentage: 30, sps: spread(2, 0, 0, 32, 0, 32) }] } } }

    const repeated = build([...teamsOf(10, "a", mega()), ...ownTeams(3, "o", mega({ sps: ours }))], ladder)
    const rare = build([...teamsOf(10, "a", mega()), ...ownTeams(2, "o", mega({ sps: ours }))], ladder)

    assert.deepEqual(repeated.sets["Charizard-Mega-Y"].sps, ours)
    assert.deepEqual(rare.sets["Charizard-Mega-Y"].sps, spread(2, 0, 0, 32, 0, 32))
  })

  it("should use the Showdown spread of the nature before the ladder", () => {
    const teams = teamsOf(10, "a", mega())
    const ladder = { ranking: [], pokemon: { charizard: { spreads: [{ percentage: 30, sps: spread(2, 0, 0, 32, 0, 32) }] } } }
    const showdown = {
      month: "2026-12",
      pokemon: {
        "Charizard-Mega-Y": [
          { nature: "Timid", sps: spread(2, 0, 0, 32, 0, 32), count: 90 },
          { nature: "Modest", sps: spread(32, 0, 2, 32, 0, 0), count: 60 }
        ]
      }
    }

    const result = buildMeta({ teams, ladder, showdown, gameData, regulation: "M-D", today }).meta

    assert.deepEqual(result.sets["Charizard-Mega-Y"].sps, spread(32, 0, 2, 32, 0, 0))
    assert.deepEqual(result.sets.Charizard.sps, spread(32, 0, 2, 32, 0, 0))
  })

  it("should skip ladder spreads that do not fit the nature", () => {
    const fast = spread(2, 0, 0, 32, 0, 32)
    const spreads = [
      { percentage: 40, sps: spread(2, 32, 0, 0, 0, 32) },
      { percentage: 30, sps: spread(32, 0, 2, 32, 0, 0) },
      { percentage: 10, sps: fast }
    ]

    const result = build(teamsOf(10, "a", member({ nature: "Timid" })), { ranking: [], pokemon: { charizard: { spreads } } })

    assert.partialDeepStrictEqual(result.sets.Charizard, { nature: "Timid", sps: fast })
  })

  it("should keep the current nature and spread when there is no source for them", () => {
    const result = build(teamsOf(10, "a", member({ nature: "Modest" })))

    assert.partialDeepStrictEqual(result.sets.Charizard, { nature: "Timid", sps: spread(1, 0, 1, 32, 0, 32) })
  })
})
