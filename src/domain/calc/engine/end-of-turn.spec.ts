import { getEndOfTurn } from "@calc/engine/end-of-turn"
import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"

function endOfTurn(defenderName: string, defenderOptions: Record<string, unknown>, moveName: string): { damage: number; texts: string[] } {
  const attacker = new Pokemon("Garchomp")
  const defender = new Pokemon(defenderName, defenderOptions as never)

  return getEndOfTurn(attacker, defender, new Move(moveName), new Field())
}

describe("getEndOfTurn — Black Sludge", () => {
  it("damages a non-Poison holder for an eighth of its max HP", () => {
    const result = endOfTurn("Blissey", { item: "Black Sludge" }, "Tackle")

    expect(result).toEqual({ damage: -41, texts: ["Black Sludge damage"] })
  })

  it("spares a non-Poison holder protected by Magic Guard", () => {
    const result = endOfTurn("Clefable", { item: "Black Sludge", ability: "Magic Guard" }, "Tackle")

    expect(result).toEqual({ damage: 0, texts: [] })
  })
})

describe("getEndOfTurn — Sea of Fire", () => {
  it("burns the defender for an eighth of its max HP under the Fire Pledge combination", () => {
    const result = endOfTurn("Blissey", {}, "Fire Pledge (Grass Pledge Boosted)")

    expect(result).toEqual({ damage: -41, texts: ["Sea of Fire damage"] })
  })

  it("burns the defender under the Grass Pledge combination as well", () => {
    const result = endOfTurn("Blissey", {}, "Grass Pledge (Fire Pledge Boosted)")

    expect(result).toEqual({ damage: -41, texts: ["Sea of Fire damage"] })
  })

  it("spares a Fire-type defender, which is immune to the Sea of Fire", () => {
    const result = endOfTurn("Charizard", {}, "Fire Pledge (Grass Pledge Boosted)")

    expect(result).toEqual({ damage: 0, texts: [] })
  })
})

describe("getEndOfTurn — Aqua Ring and Ingrain", () => {
  const garchomp = () => new Pokemon("Garchomp", { sps: { atk: 32 }, nature: "Adamant" })
  const defenderSide = (side: { isAquaRing?: boolean; isIngrain?: boolean }) => new Field({ defenderSide: side })

  it("recovers a sixteenth of the defender's max HP with Aqua Ring", () => {
    const defender = new Pokemon("Milotic", { sps: { hp: 32 } })

    const result = getEndOfTurn(garchomp(), defender, new Move("Earthquake"), defenderSide({ isAquaRing: true }))

    expect(result).toEqual({ damage: 12, texts: ["Aqua Ring recovery"] })
  })

  it("recovers a sixteenth of the defender's max HP with Ingrain", () => {
    const defender = new Pokemon("Venusaur", { sps: { hp: 32 } })

    const result = getEndOfTurn(garchomp(), defender, new Move("Earthquake"), defenderSide({ isIngrain: true }))

    expect(result).toEqual({ damage: 11, texts: ["Ingrain recovery"] })
  })

  it("stacks Aqua Ring and Ingrain as two separate recoveries", () => {
    const defender = new Pokemon("Swampert", { sps: { hp: 32 } })

    const result = getEndOfTurn(garchomp(), defender, new Move("Earthquake"), defenderSide({ isAquaRing: true, isIngrain: true }))

    expect(result).toEqual({ damage: 24, texts: ["Aqua Ring recovery", "Ingrain recovery"] })
  })

  it("rounds the Big Root boost of Aqua Ring to the nearest HP", () => {
    const defender = new Pokemon("Milotic", { sps: { hp: 32 }, item: "Big Root" })

    const result = getEndOfTurn(garchomp(), defender, new Move("Earthquake"), defenderSide({ isAquaRing: true }))

    expect(result).toEqual({ damage: 16, texts: ["Aqua Ring recovery"] })
  })

  it("boosts both Aqua Ring and Ingrain with Big Root", () => {
    const defender = new Pokemon("Azumarill", { sps: { hp: 32 }, item: "Big Root" })

    const result = getEndOfTurn(garchomp(), defender, new Move("Earthquake"), defenderSide({ isAquaRing: true, isIngrain: true }))

    expect(result).toEqual({ damage: 32, texts: ["Aqua Ring recovery", "Ingrain recovery"] })
  })

  it("blocks Aqua Ring and Ingrain under Psychic Noise", () => {
    const attacker = new Pokemon("Garchomp", { sps: { spa: 32 }, nature: "Modest" })
    const defender = new Pokemon("Milotic", { sps: { hp: 32 } })

    const result = getEndOfTurn(attacker, defender, new Move("Psychic Noise"), defenderSide({ isAquaRing: true, isIngrain: true }))

    expect(result).toEqual({ damage: 0, texts: [] })
  })

  it("adds Aqua Ring and Ingrain to the Big Root boosted Leech Seed recovery", () => {
    const attacker = new Pokemon("Garchomp", { sps: { hp: 32 } })
    const defender = new Pokemon("Venusaur", { sps: { hp: 32 }, item: "Big Root" })
    const field = new Field({ attackerSide: { isSeeded: true }, defenderSide: { isAquaRing: true, isIngrain: true } })

    const result = getEndOfTurn(attacker, defender, new Move("Earthquake"), field)

    expect(result).toEqual({ damage: 62, texts: ["Aqua Ring recovery", "Ingrain recovery", "Leech Seed recovery"] })
  })
})

describe("getEndOfTurn — Leech Seed with Big Root", () => {
  it("rounds the Big Root boost of the drained HP to the nearest HP", () => {
    const attacker = new Pokemon("Garchomp", { sps: { hp: 32 } })
    const defender = new Pokemon("Snorlax", { sps: { hp: 32 }, item: "Big Root" })

    const result = getEndOfTurn(attacker, defender, new Move("Earthquake"), new Field({ attackerSide: { isSeeded: true } }))

    expect(result).toEqual({ damage: 34, texts: ["Leech Seed recovery"] })
  })
})
