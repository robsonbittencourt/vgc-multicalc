import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { tournamentRegulation } from "../lambda/meta/regulations.mjs"

const withHeatran = ["heatran", "rillaboom"]
const withoutHeatran = ["incineroar", "rillaboom"]

describe("tournamentRegulation", () => {
  for (const [name, expected] of [
    ["Pre-Vegas Reg MC #2", "M-C"],
    ["Palafin Pals Reg M-B #5", "M-B"],
    ["Weekly M-D Cup", "M-D"]
  ]) {
    it(`should trust the name of ${name}`, () => {
      assert.equal(tournamentRegulation(name, [withHeatran]), expected)
    })
  }

  it("should use the Pokémon only allowed in the regulation when the name says nothing", () => {
    assert.equal(tournamentRegulation("MC Cup #4", [withHeatran, withoutHeatran, withoutHeatran, withoutHeatran, withoutHeatran]), "M-D")
  })

  it("should not identify a tournament where those Pokémon are rare", () => {
    assert.equal(tournamentRegulation("Weekly", [withHeatran, ...Array(9).fill(withoutHeatran)]), null)
  })
})
