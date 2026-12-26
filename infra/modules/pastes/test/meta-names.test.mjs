import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { createNormalizer } from "../lambda/meta/names.mjs"
import { gameData } from "./fixtures/meta-game-data.mjs"

describe("createNormalizer", () => {
  it("should take the Mega form from the stone", () => {
    const { normalize } = createNormalizer(gameData)

    const result = normalize({ species: "charizard", item: "Charizardite Y", ability: "Blaze", nature: "modest", moves: ["Heat Wave"] })

    assert.deepEqual(result, { base: "Charizard", form: "Charizard-Mega-Y", item: "Charizardite Y", ability: "Blaze", nature: "Modest", moves: ["Heat Wave"], sps: null })
  })

  for (const [species, item, base, form] of [
    ["Charizard-Mega-Y", "Charizardite Y", "Charizard", "Charizard-Mega-Y"],
    ["floette", "Floettite", "Floette-Eternal", "Floette-Mega"],
    ["Floette-Mega", "Floettite", "Floette-Eternal", "Floette-Mega"],
    ["Floette-Mega", undefined, "Floette-Eternal", "Floette-Mega"],
    ["Charizard-Mega-Y", undefined, "Charizard", "Charizard-Mega-Y"],
    ["tatsugiri-droopy", "Focus Sash", "Tatsugiri", "Tatsugiri"],
    ["aegislash", "Life Orb", "Aegislash-Shield", "Aegislash-Shield"]
  ]) {
    it(`should read ${species} with ${item} as ${base} in the form ${form}`, () => {
      const { normalize } = createNormalizer(gameData)

      const result = normalize({ species, item, moves: [] })

      assert.deepEqual([result.base, result.form], [base, form])
    })
  }

  it("should drop and report unknown names but not placeholders", () => {
    const { normalize, unknown } = createNormalizer(gameData)

    const result = normalize({ species: "charizard", item: "Lif Orb", nature: "X", moves: ["x", "Heat Wav", "Protect"] })

    assert.partialDeepStrictEqual(result, { item: null, nature: null, moves: ["Protect"] })
    assert.deepEqual(unknown, { pokemon: {}, item: { "Lif Orb": 1 }, move: { "Heat Wav": 1 }, ability: {}, nature: {} })
  })
})
