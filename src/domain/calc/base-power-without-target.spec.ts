import { basePowerWithoutTarget, calculate, Field, Move, Pokemon } from "@calc"

describe("Base power without a target", () => {
  const doubles = new Field({ gameType: "Doubles" })

  it("should keep the base power of a move with no condition", () => {
    const gardevoir = new Pokemon("Gardevoir", {})

    expect(basePowerWithoutTarget(gardevoir, new Move("Moonblast"), doubles)).toBe(95)
  })

  it("should lower Eruption with the remaining HP", () => {
    const typhlosion = new Pokemon("Typhlosion", {})
    typhlosion.originalCurrentHp = Math.round(typhlosion.maxHp() * 0.5)

    expect(basePowerWithoutTarget(typhlosion, new Move("Eruption"), doubles)).toBe(75)
  })

  it("should raise Reversal as the HP drops", () => {
    const fullHp = new Pokemon("Incineroar", {})
    const lowHp = new Pokemon("Incineroar", {})
    lowHp.originalCurrentHp = 1

    expect(basePowerWithoutTarget(fullHp, new Move("Reversal"), doubles)).toBe(20)
    expect(basePowerWithoutTarget(lowHp, new Move("Reversal"), doubles)).toBe(200)
  })

  it("should keep Stomping Tantrum when the last move did not fail", () => {
    const ursaluna = new Pokemon("Ursaluna", {})

    expect(basePowerWithoutTarget(ursaluna, new Move("Stomping Tantrum"), doubles)).toBe(75)
  })

  it("should double Facade when the Pokémon is burned", () => {
    const burned = new Pokemon("Ursaluna", { status: "brn" })
    const healthy = new Pokemon("Ursaluna", {})

    expect(basePowerWithoutTarget(burned, new Move("Facade"), doubles)).toBe(140)
    expect(basePowerWithoutTarget(healthy, new Move("Facade"), doubles)).toBe(70)
  })

  it("should follow the weather for Weather Ball and Solar Beam", () => {
    const pelipper = new Pokemon("Pelipper", {})
    const venusaur = new Pokemon("Venusaur", {})
    const rain = new Field({ gameType: "Doubles", weather: "Rain" })

    expect(basePowerWithoutTarget(pelipper, new Move("Weather Ball"), rain)).toBe(100)
    expect(basePowerWithoutTarget(venusaur, new Move("Solar Beam"), rain)).toBe(60)
  })

  it("should keep the base power of a move that also depends on the target", () => {
    const gengar = new Pokemon("Gengar", {})

    expect(basePowerWithoutTarget(gengar, new Move("Hex"), doubles)).toBe(65)
  })

  it("should have no base power for a move that depends only on the target", () => {
    const dragonite = new Pokemon("Dragonite", {})

    expect(basePowerWithoutTarget(dragonite, new Move("Low Kick"), doubles)).toBeUndefined()
  })

  it("should have no base power for a status move", () => {
    const incineroar = new Pokemon("Incineroar", {})

    expect(basePowerWithoutTarget(incineroar, new Move("Protect"), doubles)).toBeUndefined()
  })
})

describe("Base power of a result", () => {
  const doubles = new Field({ gameType: "Doubles" })

  it("should use the weight of the target for Low Kick", () => {
    const result = calculate(new Pokemon("Dragonite", {}), new Pokemon("Tyranitar", {}), new Move("Low Kick"), doubles)

    expect(result.basePower()).toBe(120)
  })

  it("should round a fractional base power", () => {
    const result = calculate(new Pokemon("Koraidon", {}), new Pokemon("Tyranitar", {}), new Move("Collision Course"), doubles)

    expect(result.basePower()).toBe(133)
  })

  it("should fall back to the base power of the move when the target is immune", () => {
    const result = calculate(new Pokemon("Gengar", {}), new Pokemon("Snorlax", {}), new Move("Hex"), doubles)

    expect(result.basePower()).toBe(65)
  })

  it("should not raise a Terastallized Low Kick against a light target to the Tera floor", () => {
    const machamp = new Pokemon("Machamp", { teraType: "Fighting" })

    const result = calculate(machamp, new Pokemon("Pikachu", {}), new Move("Low Kick"), doubles)

    expect(result.basePower()).toBe(20)
  })

  it("should have no base power when Fling has no item to throw", () => {
    const result = calculate(new Pokemon("Incineroar", {}), new Pokemon("Snorlax", {}), new Move("Fling"), doubles)

    expect(result.basePower()).toBeUndefined()
  })
})
