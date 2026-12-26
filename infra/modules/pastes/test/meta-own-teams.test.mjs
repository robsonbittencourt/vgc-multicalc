import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { parseShowdownTeam, validSps } from "../lambda/meta/own-teams.mjs"
import { spread } from "./fixtures/meta-game-data.mjs"

describe("parseShowdownTeam", () => {
  it("should read every field of each set", () => {
    const showdown = "Nick (Indeedee-F) (F) @ Rocky Helmet  \nAbility: Psychic Surge  \nLevel: 50  \nEVs: 32 HP / 32 Def / 2 SpD  \nBold Nature  \n- Follow Me  \n- Protect  \n\nHeatran\nAbility: Flash Fire\n- Heat Wave\n"

    const result = parseShowdownTeam(showdown)

    assert.deepEqual(result, [
      { species: "Indeedee-F", item: "Rocky Helmet", ability: "Psychic Surge", nature: "Bold", moves: ["Follow Me", "Protect"], sps: spread(32, 0, 32, 0, 2, 0) },
      { species: "Heatran", item: undefined, ability: "Flash Fire", nature: undefined, moves: ["Heat Wave"], sps: null }
    ])
  })
})

describe("validSps", () => {
  for (const [_, sps, expected] of [
    ["empty", spread(0, 0, 0, 0, 0, 0), null],
    ["in the EV scale", spread(252, 0, 0, 252, 4, 0), null],
    ["over the total", spread(32, 32, 32, 0, 0, 0), null],
    ["valid", spread(2, 0, 0, 32, 0, 32), spread(2, 0, 0, 32, 0, 32)]
  ]) {
    it(`should handle a spread that is ${_}`, () => {
      assert.deepEqual(validSps(sps), expected)
    })
  }
})
