import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { recency, teamCategory, weighTeams } from "../lambda/meta/weights.mjs"
import { member, team } from "./fixtures/meta-game-data.mjs"

const today = "2026-12-26"

describe("teamCategory", () => {
  for (const [source, expected] of [
    [{ source: "limitless", players: 128 }, "limitlessLarge"],
    [{ source: "limitless", players: 127 }, "limitless"],
    [{ source: "limitless", players: 31 }, "limitlessSmall"],
    [{ source: "own", event: "Las Vegas Regional 2027 (Seniors)" }, "major"],
    [{ source: "own", event: "Singapore PBL 2027" }, "major"],
    [{ source: "own", event: "VR December Challenge #2" }, "vrChallenge"],
    [{ source: "own", event: "TeraSquare #100" }, "community"],
    [{ source: "own", event: null }, "community"]
  ]) {
    it(`should classify ${JSON.stringify(source)} as ${expected}`, () => {
      assert.equal(teamCategory(source), expected)
    })
  }
})

describe("recency", () => {
  it("should halve the weight every 14 days", () => {
    assert.deepEqual([recency("2026-12-26", today), recency("2026-12-12", today), recency("2026-11-28", today)], [1, 0.5, 0.25])
  })
})

describe("weighTeams", () => {
  it("should count the same player with the same team once, with the highest weight", () => {
    const small = team({ players: 40 }, member())
    const large = team({ players: 200 }, member())

    const result = weighTeams([small, large], today)

    assert.deepEqual(
      result.map(({ weight, category }) => [weight, category]),
      [[2, "limitlessLarge"]]
    )
  })

  it("should count the same team of different players and different teams of the same player", () => {
    const result = weighTeams([team({ player: "ana" }, member()), team({ player: "bia" }, member()), team({ player: "ana" }, member({ item: "Focus Sash" }))], today)

    assert.equal(result.length, 3)
  })

  it("should skip a loose team that was already counted in a tournament", () => {
    const loose = team({ source: "own", event: null, player: "outra" }, member())

    assert.equal(weighTeams([team({}, member()), loose], today).length, 1)
    assert.equal(weighTeams([loose], today).length, 1)
  })

  it("should leave out a team with an unknown Pokémon", () => {
    assert.deepEqual(weighTeams([team({}, member(), member({ base: null, form: null }))], today), [])
  })
})
