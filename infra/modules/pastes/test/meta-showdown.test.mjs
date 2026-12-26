import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { createNormalizer } from "../lambda/meta/names.mjs"
import { closedMonths, showdownData } from "../lambda/meta/showdown.mjs"
import { gameData, spread } from "./fixtures/meta-game-data.mjs"

const { normalize } = createNormalizer(gameData)
const listing = '<a href="gen9championsvgc2026regmcbo3-0.json"> <a href="gen9championsvgc2027regmd-0.json"> <a href="gen9championsvgc2027regmdbo3-0.json"> <a href="gen9championsvgc2027regmdbo3-1760.json">'
const chaos = JSON.stringify({ data: { "Floette-Mega": { Spreads: { "Modest:28/0/14/15/0/9": 3, "Timid:2/0/0/32/0/32": 8 } }, Clefable: { Spreads: { "Bold:32/0/32/0/2/0": 5 } } } })

function setup(pages, files = {}) {
  const requested = []
  const store = { getJson: async key => files[key] ?? null, putJson: async (key, value) => (files[key] = value) }
  const getText = async url => {
    const page = url.replace("https://www.smogon.com/stats/", "")
    requested.push(page)

    return pages[page] ?? null
  }

  return { files, requested, load: day => showdownData({ store, regulation: "M-D", start: "2026-12-02", day, normalize, getText }) }
}

describe("closedMonths", () => {
  for (const [day, expected] of [
    ["2026-12-26", []],
    ["2027-01-01", ["2026-12"]],
    ["2027-02-10", ["2027-01", "2026-12"]]
  ]) {
    it(`should list the finished months of the regulation on ${day}`, () => {
      assert.deepEqual(closedMonths("2026-12-02", day), expected)
    })
  }
})

describe("showdownData", () => {
  it("should not look for stats before the first month of the regulation ends", async () => {
    const { load, requested } = setup({})

    assert.equal(await load("2026-12-31"), null)
    assert.deepEqual(requested, [])
  })

  it("should be empty, and not saved, while the month is not published", async () => {
    const { load, files } = setup({})

    assert.equal(await load("2027-01-01"), null)
    assert.deepEqual(files, {})
  })

  it("should read the best-of-three stats of the regulation and keep the month", async () => {
    const { load, requested } = setup({ "2026-12/chaos/": listing, "2026-12/chaos/gen9championsvgc2027regmdbo3-0.json": chaos })

    const result = await load("2027-01-04")
    const again = await load("2027-01-05")

    assert.deepEqual(result, {
      month: "2026-12",
      format: "gen9championsvgc2027regmdbo3",
      pokemon: {
        "Floette-Mega": [
          { nature: "Timid", sps: spread(2, 0, 0, 32, 0, 32), count: 8 },
          { nature: "Modest", sps: spread(28, 0, 14, 15, 0, 9), count: 3 }
        ],
        Clefable: [{ nature: "Bold", sps: spread(32, 0, 32, 0, 2, 0), count: 5 }]
      }
    })
    assert.deepEqual(again, result)
    assert.deepEqual(requested, ["2026-12/chaos/", "2026-12/chaos/gen9championsvgc2027regmdbo3-0.json"])
  })

  it("should keep using the previous month until the new one is published", async () => {
    const saved = { month: "2026-12", pokemon: {} }
    const { load } = setup({}, { "meta/showdown/m-d-2026-12.json": saved })

    assert.deepEqual(await load("2027-02-01"), saved)
  })
})
