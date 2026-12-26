import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { speedStatistics, speedValue } from "../lambda/meta/speed.mjs"
import { gameData, spread } from "./fixtures/meta-game-data.mjs"

const statistics = overrides => speedStatistics({ baseSpeed: 100, natures: new Map(), items: new Map([["Life Orb", 1]]), samples: [], ladder: null, gameData, referenceDate: "2026-12-26", ...overrides })

describe("speedValue", () => {
  for (const [base, group, sps, expected] of [
    [120, "neutral", 0, 140],
    [120, "neutral", 32, 172],
    [120, "faster", 32, 189],
    [120, "slower", 0, 126]
  ]) {
    it(`should calculate base ${base}, ${group} with ${sps} SPs as ${expected}`, () => {
      assert.equal(speedValue(base, group, sps), expected)
    })
  }
})

describe("speedStatistics", () => {
  it("should count spreads without Speed", () => {
    const ladder = {
      spreads: [
        { percentage: 75, sps: spread(32, 0, 32, 0, 2, 0) },
        { percentage: 25, sps: spread(2, 0, 32, 0, 0, 32) }
      ]
    }

    const result = statistics({ baseSpeed: 60, natures: new Map([["Bold", 10]]), ladder })

    assert.deepEqual(result.statistics, [
      { type: "usage", speed: 80, percentile: 75, percentage: 75, speedSp: 0, nature: "Bold" },
      { type: "usage", speed: 112, percentile: 100, percentage: 25, speedSp: 32, nature: "Bold" }
    ])
  })

  it("should take natures from the tournaments and blend our Stat Points with 8 ladder sets", () => {
    const natures = new Map([
      ["Timid", 60],
      ["Modest", 40]
    ])
    const samples = [...Array(8).fill({ nature: "Timid", sps: spread(2, 0, 0, 32, 0, 32) })]
    const ladder = { spreads: [{ percentage: 50, sps: spread(20, 0, 0, 32, 0, 14) }] }

    const result = statistics({ natures, samples, ladder })

    assert.deepEqual(result.statistics, [
      { type: "usage", speed: 134, percentile: 40, percentage: 40, speedSp: 14, nature: "Modest" },
      { type: "usage", speed: 147, percentile: 70, percentage: 30, speedSp: 14, nature: "Timid" },
      { type: "usage", speed: 167, percentile: 100, percentage: 30, speedSp: 32, nature: "Timid" }
    ])
  })

  it("should give Showdown the weight of 30 sets, only within each nature group", () => {
    const natures = new Map([["Timid", 1]])
    const samples = Array(10).fill({ nature: "Timid", sps: spread(2, 0, 0, 32, 0, 32) })
    const showdown = [
      { nature: "Timid", sps: spread(20, 0, 0, 32, 0, 14), count: 5000 },
      { nature: "Modest", sps: spread(32, 0, 2, 32, 0, 0), count: 9000 }
    ]

    const result = statistics({ natures, samples, showdown })

    assert.deepEqual(
      result.statistics.map(({ speed, percentage }) => [speed, percentage]),
      [
        [147, 75],
        [167, 25]
      ]
    )
  })

  it("should not give a rare Showdown spread more weight than its own sets", () => {
    const natures = new Map([["Timid", 1]])
    const samples = Array(6).fill({ nature: "Timid", sps: spread(2, 0, 0, 32, 0, 32) })
    const showdown = [{ nature: "Timid", sps: spread(20, 0, 0, 32, 0, 14), count: 2 }]

    const result = statistics({ natures, samples, showdown })

    assert.deepEqual(
      result.statistics.map(({ speed, percentage }) => [speed, percentage]),
      [
        [147, 25],
        [167, 75]
      ]
    )
  })

  it("should not give Speed from the ladder to a nature that lowers it", () => {
    const ladder = {
      spreads: [
        { percentage: 50, sps: spread(2, 0, 0, 32, 0, 32) },
        { percentage: 10, sps: spread(32, 0, 2, 32, 0, 0) }
      ]
    }

    const result = statistics({ natures: new Map([["Quiet", 1]]), ladder })

    assert.deepEqual(result.statistics, [{ type: "usage", speed: 108, percentile: 100, percentage: 100, speedSp: 0, nature: "Quiet" }])
  })

  for (const [scarf, expected] of [
    [5, [{ type: "scarf", speed: 250, percentile: 100, percentage: 5, speedSp: 32, nature: "" }]],
    [4, []]
  ]) {
    it(`should list Choice Scarf at ${scarf}% of use`, () => {
      const items = new Map([
        ["Life Orb", 100 - scarf],
        ["Choice Scarf", scarf]
      ])

      const result = statistics({ items })

      assert.deepEqual(result.statistics, expected)
      assert.deepEqual([result.choiceScarfPercentage, result.choiceScarfIsMoreUsed], [scarf, false])
    })
  }
})
