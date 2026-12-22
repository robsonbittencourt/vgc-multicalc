import { Ability } from "@multicalc/model/ability"
import { Field } from "@multicalc/model/field"
import { Move } from "@multicalc/model/move"
import { Pokemon } from "@multicalc/model/pokemon"
import { MoveProbability, NEUTRAL_ACCURACY_CONDITIONS } from "@multicalc/probability-calc/move-probability"

describe("MoveProbability — calculateMultiHitProbabilities", () => {
  let service: MoveProbability
  let attacker: Pokemon
  let field: Field

  beforeEach(() => {
    service = new MoveProbability()
    attacker = new Pokemon("Pikachu")
    field = new Field()
  })

  it("should return empty for a move without multiaccuracy", () => {
    const move = new Move("Thunderbolt")

    const result = service.calculateMultiHitProbabilities(move, attacker, field)

    expect(result).toEqual([])
  })

  it("should return distinct min, middle and max hit probabilities for Triple Axel", () => {
    const move = new Move("Triple Axel")

    const result = service.calculateMultiHitProbabilities(move, attacker, field)

    expect(result).toEqual([
      { hits: 1, chance: 0.9 },
      { hits: 2, chance: 0.81 },
      { hits: 3, chance: 0.7290000000000001 }
    ])
  })

  it("should return distinct hit counts collapsing to min, middle and max for Population Bomb", () => {
    const move = new Move("Population Bomb")

    const result = service.calculateMultiHitProbabilities(move, attacker, field)

    expect(result).toEqual([
      { hits: 1, chance: 0.9 },
      { hits: 5, chance: 0.5904900000000001 },
      { hits: 10, chance: 0.3486784401000001 }
    ])
  })

  it("should check the accuracy only once with Loaded Dice", () => {
    const move = new Move("Triple Axel")
    const loadedDice = new Pokemon("Pikachu", { item: "Loaded Dice" })

    const result = service.calculateMultiHitProbabilities(move, loadedDice, field)

    expect(result).toEqual([
      { hits: 1, chance: 0.9 },
      { hits: 2, chance: 0.9 },
      { hits: 3, chance: 0.9 }
    ])
  })

  it("should check the accuracy only once with Skill Link", () => {
    const move = new Move("Triple Axel")
    const skillLink = new Pokemon("Cloyster", { ability: new Ability("Skill Link") })

    const result = service.calculateMultiHitProbabilities(move, skillLink, field)

    expect(result).toEqual([
      { hits: 1, chance: 0.9 },
      { hits: 2, chance: 0.9 },
      { hits: 3, chance: 0.9 }
    ])
  })

  it("should roll from four to ten hits for Population Bomb with Loaded Dice", () => {
    const move = new Move("Population Bomb")
    const loadedDice = new Pokemon("Maushold", { item: "Loaded Dice" })

    const result = service.calculateMultiHitProbabilities(move, loadedDice, field)

    expect(result.map(r => r.hits)).toEqual([1, 5, 10])
    expect(result[0].chance).toBe(0.9)
    expect(result[1].chance).toBeCloseTo((0.9 * 6) / 7, 10)
    expect(result[2].chance).toBeCloseTo(0.9 / 7, 10)
  })

  it("should still show the Loaded Dice roll when Population Bomb cannot miss", () => {
    const move = new Move("Population Bomb")
    const loadedDice = new Pokemon("Maushold", { item: "Loaded Dice" })

    const result = service.calculateMultiHitProbabilities(move, loadedDice, new Field({ isGravity: true }))

    expect(result[0].chance).toBe(1)
    expect(result[1].chance).toBeCloseTo(6 / 7, 10)
    expect(result[2].chance).toBeCloseTo(1 / 7, 10)
  })

  it("should always reach ten hits after the first one for Population Bomb with Skill Link", () => {
    const move = new Move("Population Bomb")
    const skillLink = new Pokemon("Cloyster", { ability: new Ability("Skill Link") })

    const result = service.calculateMultiHitProbabilities(move, skillLink, field)

    expect(result).toEqual([
      { hits: 1, chance: 0.9 },
      { hits: 5, chance: 0.9 },
      { hits: 10, chance: 0.9 }
    ])
  })

  it("should lower every hit count when the target raised its evasion against Loaded Dice", () => {
    const move = new Move("Triple Axel")
    const loadedDice = new Pokemon("Pikachu", { item: "Loaded Dice" })

    const result = service.calculateMultiHitProbabilities(move, loadedDice, field, { ...NEUTRAL_ACCURACY_CONDITIONS, evasionStage: 1 })

    expect(result).toEqual([
      { hits: 1, chance: 0.67 },
      { hits: 2, chance: 0.67 },
      { hits: 3, chance: 0.67 }
    ])
  })

  it("should return empty with Skill Link when the first hit cannot miss", () => {
    const move = new Move("Triple Axel")
    const skillLink = new Pokemon("Cloyster", { ability: new Ability("Skill Link") })

    const result = service.calculateMultiHitProbabilities(move, skillLink, new Field({ isGravity: true }), { ...NEUTRAL_ACCURACY_CONDITIONS, evasionStage: 1 })

    expect(result).toEqual([])
  })

  it("should return empty when effective accuracy reaches 100 percent via No Guard", () => {
    const move = new Move("Triple Axel")
    const noGuard = new Pokemon("Pikachu", { ability: new Ability("No Guard") })

    const result = service.calculateMultiHitProbabilities(move, noGuard, field)

    expect(result).toEqual([])
  })

  it("should return distinct min, middle and max hit probabilities for Triple Kick", () => {
    const move = new Move("Triple Kick")

    const result = service.calculateMultiHitProbabilities(move, attacker, field)

    expect(result).toEqual([
      { hits: 1, chance: 0.9 },
      { hits: 2, chance: 0.81 },
      { hits: 3, chance: 0.7290000000000001 }
    ])
  })

  it("should apply the evasion stage on every hit", () => {
    const move = new Move("Triple Axel")

    const result = service.calculateMultiHitProbabilities(move, attacker, field, { ...NEUTRAL_ACCURACY_CONDITIONS, evasionStage: 1 })

    expect(result[0].chance).toBeCloseTo(0.67, 10)
    expect(result[1].chance).toBeCloseTo(0.67 * 0.67, 10)
    expect(result[2].chance).toBeCloseTo(0.67 * 0.67 * 0.67, 10)
  })

  it("should apply the modifiers on every hit when there is an evasion stage", () => {
    const move = new Move("Triple Axel")

    const result = service.calculateMultiHitProbabilities(move, attacker, field, { ...NEUTRAL_ACCURACY_CONDITIONS, evasionStage: 1, brightPowder: true })

    expect(result[0].chance).toBeCloseTo(0.6, 10)
    expect(result[1].chance).toBeCloseTo(0.6 * 0.6, 10)
    expect(result[2].chance).toBeCloseTo(0.6 * 0.6 * 0.6, 10)
  })

  it("should combine the accuracy and evasion stages on every hit", () => {
    const move = new Move("Triple Axel")

    const result = service.calculateMultiHitProbabilities(move, attacker, field, { ...NEUTRAL_ACCURACY_CONDITIONS, accuracyStage: 1, evasionStage: 3 })

    expect(result[0].chance).toBeCloseTo(0.54, 10)
    expect(result[1].chance).toBeCloseTo(0.54 * 0.54, 10)
    expect(result[2].chance).toBeCloseTo(0.54 * 0.54 * 0.54, 10)
  })

  it("should return empty when the modifiers make up for the stages", () => {
    const move = new Move("Population Bomb")
    const compoundEyes = new Pokemon("Pikachu", { ability: new Ability("Compound Eyes"), item: "Wide Lens" })

    const result = service.calculateMultiHitProbabilities(move, compoundEyes, new Field({ isGravity: true }), { ...NEUTRAL_ACCURACY_CONDITIONS, accuracyStage: -5, evasionStage: -2 })

    expect(result).toEqual([])
  })

  it("should ignore the evasion stage on every hit when the attacker has Keen Eye", () => {
    const move = new Move("Triple Axel")
    const keenEye = new Pokemon("Pikachu", { ability: new Ability("Keen Eye") })

    const result = service.calculateMultiHitProbabilities(move, keenEye, field, { ...NEUTRAL_ACCURACY_CONDITIONS, evasionStage: 2 })

    expect(result[2].chance).toBeCloseTo(0.729, 10)
  })
})
