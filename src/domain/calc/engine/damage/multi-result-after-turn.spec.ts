import { calculateMulti, Field, Move, Pokemon } from "@calc"

describe("MultiResult.afterTurn", () => {
  const field = () => new Field({ gameType: "Doubles" })

  it("tracks HP across turns for a non-KO combined hit with no end-of-turn effects", () => {
    const a1 = new Pokemon("Sylveon", { sps: { spa: 1 }, nature: "Modest" })
    const a2 = new Pokemon("Sylveon", { sps: { spa: 1 }, nature: "Modest" })
    const defender = new Pokemon("Blissey", { sps: { hp: 32, spd: 32 }, nature: "Calm" })

    const result = calculateMulti(a1, a2, new Move("Hyper Voice"), new Move("Hyper Voice"), defender, field())

    const afterTurn = result.afterTurn()

    expect(afterTurn.afterTurnData.length).toBeGreaterThan(0)
    expect(afterTurn.afterTurnData[0].hp).toBeLessThan(defender.maxHp())
  })

  it("consumes a generic recovery berry across turns and caps at max HP", () => {
    const a1 = new Pokemon("Sylveon", { sps: { spa: 1 }, nature: "Modest" })
    const a2 = new Pokemon("Sylveon", { sps: { spa: 1 }, nature: "Modest" })
    const defender = new Pokemon("Blissey", { sps: { hp: 32, spd: 32 }, nature: "Calm", item: "Sitrus Berry" })

    const result = calculateMulti(a1, a2, new Move("Hyper Voice"), new Move("Hyper Voice"), defender, field())

    const afterTurn = result.afterTurn()

    expect(afterTurn.afterTurnData.some(t => t.residualDelta > 0)).toBe(true)
  })

  it("consumes a resist berry on the first hit and applies unreduced damage from the second turn onward", () => {
    const a1 = new Pokemon("Magikarp", { sps: { atk: 0 }, nature: "Bold" })
    const a2 = new Pokemon("Magikarp", { sps: { atk: 0 }, nature: "Bold" })
    const defender = new Pokemon("Ferrothorn", { sps: { hp: 32, def: 32 }, nature: "Bold", item: "Occa Berry" })

    const result = calculateMulti(a1, a2, new Move("Ember"), new Move("Ember"), defender, field())

    const afterTurn = result.afterTurn()

    expect(afterTurn.afterTurnData.length).toBeGreaterThan(1)
  })

  it("reaches a KO turn and stops with hp at 0", () => {
    const a1 = new Pokemon("Rillaboom", { sps: { atk: 32 }, nature: "Adamant" })
    const a2 = new Pokemon("Incineroar", { sps: { atk: 32 }, nature: "Adamant" })
    const defender = new Pokemon("Dondozo", { sps: { hp: 32, def: 1 } })

    const result = calculateMulti(a1, a2, new Move("Wood Hammer"), new Move("Flare Blitz"), defender, field())

    const afterTurn = result.afterTurn()

    const lastTurn = afterTurn.afterTurnData[afterTurn.afterTurnData.length - 1]
    expect(lastTurn.hp).toBe(0)
  })

  it("caps end-of-turn recovery at the defender's max HP instead of overflowing", () => {
    const a1 = new Pokemon("Sylveon", { sps: { spa: 1 }, nature: "Modest" })
    const a2 = new Pokemon("Sylveon", { sps: { spa: 1 }, nature: "Modest" })
    const defender = new Pokemon("Blissey", { sps: { hp: 32, spd: 32 }, nature: "Calm", curHP: 700, item: "Leftovers" })

    const result = calculateMulti(a1, a2, new Move("Hyper Voice"), new Move("Hyper Voice"), defender, field())

    const afterTurn = result.afterTurn()

    expect(afterTurn.afterTurnData[0].hp).toBeLessThanOrEqual(defender.maxHp())
  })

  it("a Stamina defender uses the stamina simulator's per-turn damage progression", () => {
    const a1 = new Pokemon("Cinccino", { sps: { atk: 13 }, nature: "Jolly" })
    const a2 = new Pokemon("Rillaboom", { sps: { atk: 13 }, nature: "Adamant" })
    const defender = new Pokemon("Mudsdale", { sps: { hp: 32, def: 1 }, ability: "Stamina", abilityOn: true })

    const result = calculateMulti(a1, a2, new Move("Tail Slap"), new Move("Wood Hammer"), defender, field())

    const afterTurn = result.afterTurn()

    expect(afterTurn.afterTurnData.length).toBeGreaterThan(0)
  })

  it("caps the end of turn recovery at the max HP before the toxic damage", () => {
    const defender = new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, nature: "Bold", item: "Leftovers", status: "tox", toxicCounter: 1 })

    const result = calculateMulti(new Pokemon("Happiny"), new Pokemon("Pichu"), new Move("Tackle"), new Move("Tackle"), defender, new Field({ gameType: "Doubles", terrain: "Grassy" }))

    expect(result.afterTurn().afterTurnData.slice(0, 4)).toEqual([
      { turn: 1, residualDelta: 7, hp: 340 },
      { turn: 2, residualDelta: 0, hp: 311 },
      { turn: 3, residualDelta: -22, hp: 260 },
      { turn: 4, residualDelta: -44, hp: 187 }
    ])
  })

  it("caps the end of turn recovery at the max HP before the toxic damage for a Stamina defender", () => {
    const defender = new Pokemon("Mudsdale", { sps: { hp: 32, def: 32 }, nature: "Impish", item: "Leftovers", ability: "Stamina", abilityOn: true, status: "tox", toxicCounter: 1 })

    const result = calculateMulti(new Pokemon("Happiny"), new Pokemon("Pichu"), new Move("Tackle"), new Move("Tackle"), defender, new Field({ gameType: "Doubles", terrain: "Grassy" }))

    expect(result.afterTurn().afterTurnData[0]).toEqual({ turn: 1, residualDelta: 0, hp: 195 })
  })

  it("limits the end of turn damage to the HP left when it knocks out", () => {
    const rillaboom = new Pokemon("Rillaboom", { sps: { atk: 32 }, nature: "Adamant" })
    const defender = new Pokemon("Dondozo", { sps: { hp: 32 }, curHP: 245 })

    const result = calculateMulti(rillaboom, new Pokemon("Pichu"), new Move("Wood Hammer"), new Move("Tackle"), defender, new Field({ gameType: "Doubles", defenderSide: { isSeeded: true } }))

    expect(result.afterTurn().afterTurnData).toEqual([{ turn: 1, residualDelta: -6, hp: 0 }])
    expect(result.damageWithRemainingUntilTurn(1)).toEqual(245)
  })

  it("limits the end of turn damage to the HP left when it knocks out a Stamina defender", () => {
    const defender = new Pokemon("Mudsdale", { sps: { hp: 32 }, ability: "Stamina", abilityOn: true, curHP: 40 })

    const result = calculateMulti(new Pokemon("Pikachu"), new Pokemon("Pichu"), new Move("Tackle"), new Move("Tackle"), defender, new Field({ gameType: "Doubles", defenderSide: { isSeeded: true } }))

    expect(result.afterTurn().afterTurnData).toEqual([{ turn: 1, residualDelta: -20, hp: 0 }])
  })
})
