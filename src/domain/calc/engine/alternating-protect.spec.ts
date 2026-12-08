import { calculate, calculateMulti, Field, Move, Pokemon } from "@calc"
import { ItemName } from "@data/types"

const field = (alternatingProtect: boolean, options: { terrain?: "Grassy"; isSeeded?: boolean } = {}) =>
  new Field({ gameType: "Doubles", terrain: options.terrain, defenderSide: { isAlternatingProtect: alternatingProtect, isSeeded: options.isSeeded } })

const rillaboom = () => new Pokemon("Rillaboom", { sps: { atk: 32 }, nature: "Adamant", item: "Miracle Seed", ability: "Grassy Surge" })
const dondozo = (def: number, item: ItemName = "Leftovers") => new Pokemon("Dondozo", { sps: { hp: 32, def }, nature: "Impish", item, boosts: { def: 2 } })

describe("Alternating Protect — one Protect turn between hits", () => {
  it("turns a guaranteed 3HKO into a chance once Leftovers and Grassy Terrain heal twice between hits", () => {
    const withoutProtect = calculate(rillaboom(), dondozo(24), new Move("Wood Hammer"), field(false, { terrain: "Grassy" }))
    const withProtect = calculate(rillaboom(), dondozo(24), new Move("Wood Hammer"), field(true, { terrain: "Grassy" }))

    expect(withoutProtect.koChance().text).toEqual("guaranteed 3HKO after Leftovers and Grassy Terrain recovery")
    expect(withProtect.koChance().text).toEqual("52.4% chance to 3HKO after Leftovers and Grassy Terrain recovery with 2 Protects (5 turns)")
    expect(withProtect.koChanceWithin(3)).toEqual(0.52392578125)
  })

  it("drops the 2HKO chance when the defender heals during the Protect turn", () => {
    const withoutProtect = calculate(rillaboom(), dondozo(0), new Move("Wood Hammer"), field(false, { terrain: "Grassy" }))
    const withProtect = calculate(rillaboom(), dondozo(0), new Move("Wood Hammer"), field(true, { terrain: "Grassy" }))

    expect(withoutProtect.koChance().text).toEqual("86.3% chance to 2HKO after Leftovers and Grassy Terrain recovery")
    expect(withProtect.koChance().text).toEqual("3.1% chance to 2HKO after Leftovers and Grassy Terrain recovery with 1 Protect (3 turns)")
  })

  it("changes nothing when there is no end of turn effect", () => {
    const withProtect = calculate(rillaboom(), dondozo(24, "Assault Vest"), new Move("Wood Hammer"), field(true))

    expect(withProtect.koChance().text).toEqual("guaranteed 3HKO")
    expect(withProtect.koChanceWithin(3)).toEqual(1)
  })

  it("brings the KO forward when the end of turn effect is damage", () => {
    const withoutProtect = calculate(rillaboom(), dondozo(32, "Assault Vest"), new Move("Wood Hammer"), field(false, { isSeeded: true }))
    const withProtect = calculate(rillaboom(), dondozo(32, "Assault Vest"), new Move("Wood Hammer"), field(true, { isSeeded: true }))

    expect(withoutProtect.koChance().text).toEqual("37.5% chance to 2HKO after Leech Seed damage")
    expect(withProtect.koChance().text).toEqual("guaranteed 2HKO after Leech Seed damage with 1 Protect (3 turns)")
  })

  it("advances the toxic counter during the Protect turn", () => {
    const blissey = () => new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, nature: "Bold", item: "Leftovers", status: "tox", toxicCounter: 3 })

    const withoutProtect = calculate(new Pokemon("Happiny"), blissey(), new Move("Tackle"), field(false))
    const withProtect = calculate(new Pokemon("Happiny"), blissey(), new Move("Tackle"), field(true))

    expect(withoutProtect.koChance().text).toEqual("11.7% chance to 4HKO after Leftovers recovery and toxic damage (turn 3)")
    expect(withProtect.koChance().text).toEqual("guaranteed 3HKO after Leftovers recovery and toxic damage (turn 3) with 2 Protects (5 turns)")
    expect([2, 3, 4].map(hits => withProtect.survivesHits(hits))).toEqual([true, false, false])
  })

  it("adds the Protect turn to the remaining HP of each hit", () => {
    const blissey = new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, nature: "Bold" })

    const result = calculate(new Pokemon("Pikachu", { sps: { atk: 32 }, nature: "Adamant" }), blissey, new Move("Body Slam"), field(true, { terrain: "Grassy" }))

    expect(result.afterTurn().afterTurnData.slice(0, 3)).toEqual([
      { turn: 1, residualDelta: 22, hp: 318 },
      { turn: 2, residualDelta: 44, hp: 296 },
      { turn: 3, residualDelta: 44, hp: 274 }
    ])
    expect(result.damageWithRemainingUntilTurn(3)).toEqual(88)
  })

  it("adds the toxic damage of the Protect turn to the remaining HP", () => {
    const blissey = new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, nature: "Bold", item: "Leftovers", status: "tox", toxicCounter: 3 })

    const result = calculate(new Pokemon("Happiny"), blissey, new Move("Tackle"), field(true))

    expect(result.afterTurn().afterTurnData).toEqual([
      { turn: 1, residualDelta: -54, hp: 296 },
      { turn: 2, residualDelta: -154, hp: 130 },
      { turn: 3, residualDelta: -118, hp: 0 }
    ])
  })

  it("heals twice between the uses of a move used over several turns", () => {
    const result = calculate(rillaboom(), dondozo(32), new Move("Wood Hammer", { timesUsed: 3 }), field(true, { terrain: "Grassy" }))

    expect(result.koChance().text).toEqual("8.6% chance to KO in 3 uses after Leftovers and Grassy Terrain recovery with 2 Protects (5 turns)")
    expect(result.koChanceWithin(3)).toEqual(0.08642578125)
  })

  it("keeps Multiscale active more often when the Protect turn restores the HP", () => {
    const dragonite = () => new Pokemon("Dragonite", { sps: { hp: 32 }, ability: "Multiscale", item: "Leftovers" } as never)

    const withoutProtect = calculate(new Pokemon("Pichu", { ability: "Static" } as never), dragonite(), new Move("Dragon Breath"), field(false))
    const withProtect = calculate(new Pokemon("Pichu", { ability: "Static" } as never), dragonite(), new Move("Dragon Breath"), field(true))

    expect(withoutProtect.damageWithRemainingUntilTurn(6, 15)).toEqual(82)
    expect(withProtect.damageWithRemainingUntilTurn(6, 15)).toEqual(2)
  })
})

describe("Alternating Protect — long KOs", () => {
  const boostedPikachu = () => new Pokemon("Pikachu", { sps: { atk: 32 }, nature: "Adamant", boosts: { atk: 1 } })
  const blissey = () => new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, nature: "Bold", item: "Leftovers" })

  it("estimates a KO beyond four hits with the extra healing", () => {
    const withoutProtect = calculate(boostedPikachu(), blissey(), new Move("Body Slam"), field(false))
    const withProtect = calculate(boostedPikachu(), blissey(), new Move("Body Slam"), field(true))

    expect(withoutProtect.koChance().text).toEqual("possible 5HKO after Leftovers recovery")
    expect(withProtect.koChance().text).toEqual("possible 6HKO after Leftovers recovery with 5 Protects (11 turns)")
  })

  it("survives five hits only when protecting between them", () => {
    const withoutProtect = calculate(boostedPikachu(), blissey(), new Move("Body Slam"), field(false))
    const withProtect = calculate(boostedPikachu(), blissey(), new Move("Body Slam"), field(true))

    expect(withoutProtect.survivesHits(5)).toBe(false)
    expect(withProtect.survivesHits(5)).toBe(true)
    expect(withProtect.koChanceWithin(7)).toEqual(0.740117758512497)
  })

  it("keeps Multiscale active through the extra healing beyond four hits", () => {
    const dragonite = () => new Pokemon("Dragonite", { sps: { hp: 32, def: 32 }, nature: "Impish", item: "Leftovers", ability: "Multiscale" })
    const pikachu = () => new Pokemon("Pikachu", { sps: { atk: 32 }, nature: "Adamant", boosts: { atk: 2 } })

    const withoutProtect = calculate(pikachu(), dragonite(), new Move("Body Slam"), field(false))
    const withProtect = calculate(pikachu(), dragonite(), new Move("Body Slam"), field(true))

    expect(withoutProtect.koChance().text).toEqual("possible 5HKO after Leftovers recovery")
    expect(withProtect.koChance().text).toEqual("possible 7HKO after Leftovers recovery with 6 Protects (13 turns)")
  })
})

describe("Alternating Protect — two attackers combined", () => {
  it("heals twice between the combined hits", () => {
    const withoutProtect = calculateMulti(rillaboom(), new Pokemon("Pikachu"), new Move("Wood Hammer"), new Move("Tackle"), dondozo(32), field(false, { terrain: "Grassy" }))
    const withProtect = calculateMulti(rillaboom(), new Pokemon("Pikachu"), new Move("Wood Hammer"), new Move("Tackle"), dondozo(32), field(true, { terrain: "Grassy" }))

    expect(withoutProtect.description()).toContain("-- guaranteed 3HKO after Leftovers and Grassy Terrain recovery")
    expect(withProtect.description()).toContain("-- 39% chance to 3HKO after Leftovers and Grassy Terrain recovery with 2 Protects (5 turns)")
    expect(withProtect.koChanceWithin(3)).toEqual(0.3901447057723999)
    expect(withProtect.koChanceLowerBound(3, 15)).toEqual(0.3901447057723999)
  })

  it("counts the Protect turns as healing when checking for a certain KO", () => {
    const withoutProtect = calculateMulti(rillaboom(), new Pokemon("Pikachu"), new Move("Wood Hammer"), new Move("Splash"), dondozo(32), field(false, { terrain: "Grassy" }))
    const withProtect = calculateMulti(rillaboom(), new Pokemon("Pikachu"), new Move("Wood Hammer"), new Move("Splash"), dondozo(32), field(true, { terrain: "Grassy" }))

    expect(withoutProtect.certainlyKOs(3)).toBe(true)
    expect(withProtect.certainlyKOs(3)).toBe(false)
  })

  it("heals twice between the combined uses of moves used over several turns", () => {
    const combined = (alternatingProtect: boolean) =>
      calculateMulti(
        new Pokemon("Pikachu", { sps: { atk: 32 }, nature: "Adamant" }),
        new Pokemon("Pikachu"),
        new Move("Body Slam", { timesUsed: 3 }),
        new Move("Tackle", { timesUsed: 3 }),
        new Pokemon("Blissey", { sps: { hp: 32 }, item: "Leftovers" }),
        field(alternatingProtect, { terrain: "Grassy" })
      )

    expect(combined(false).description()).toContain("-- guaranteed KO in 3 turns after Leftovers and Grassy Terrain recovery")
    expect(combined(true).description()).toContain("-- 36.3% chance to KO in 3 uses after Leftovers and Grassy Terrain recovery with 2 Protects (5 turns)")
    expect(combined(true).afterTurn().afterTurnData).toEqual([
      { turn: 1, residualDelta: 44, hp: 213 },
      { turn: 2, residualDelta: 88, hp: 108 },
      { turn: 3, residualDelta: 44, hp: 0 }
    ])
  })

  it("adds the Protect turn to the remaining HP of each combined turn", () => {
    const result = calculateMulti(rillaboom(), rillaboom(), new Move("Wood Hammer"), new Move("Grassy Glide"), dondozo(32), field(true, { terrain: "Grassy" }))

    expect(result.afterTurn().afterTurnData).toEqual([
      { turn: 1, residualDelta: 32, hp: 89 },
      { turn: 2, residualDelta: 32, hp: 0 }
    ])
  })

  it("leaves the Leech Seed damage of a Protect turn out after the last combined hit", () => {
    const combined = (alternatingProtect: boolean) =>
      calculateMulti(new Pokemon("Pikachu", { sps: { atk: 32 }, nature: "Adamant" }), new Pokemon("Pikachu"), new Move("Body Slam"), new Move("Tackle"), new Pokemon("Snorlax", { sps: { hp: 32 } }), field(alternatingProtect, { isSeeded: true }))

    expect(combined(false).description()).toContain("-- guaranteed 3HKO after Leech Seed damage")
    expect(combined(true).description()).toContain("-- guaranteed 3HKO after Leech Seed damage with 2 Protects (5 turns)")
    expect([1, 2, 3].map(hits => combined(true).koChanceWithin(hits))).toEqual([0, 0, 1])
  })

  it("adds the toxic damage of the Protect turn to the remaining HP of each combined turn", () => {
    const combined = (alternatingProtect: boolean) =>
      calculateMulti(
        new Pokemon("Pikachu", { sps: { atk: 32 }, nature: "Adamant" }),
        new Pokemon("Pikachu"),
        new Move("Body Slam"),
        new Move("Tackle"),
        new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, nature: "Bold", item: "Leftovers", status: "tox", toxicCounter: 1 }),
        field(alternatingProtect)
      )

    expect(combined(false).afterTurn().afterTurnData).toEqual([
      { turn: 1, residualDelta: 0, hp: 275 },
      { turn: 2, residualDelta: -22, hp: 166 },
      { turn: 3, residualDelta: -44, hp: 35 },
      { turn: 4, residualDelta: 0, hp: 0 }
    ])
    expect(combined(true).afterTurn().afterTurnData).toEqual([
      { turn: 1, residualDelta: 0, hp: 275 },
      { turn: 2, residualDelta: -66, hp: 122 },
      { turn: 3, residualDelta: -66, hp: 0 }
    ])
  })
})
