import { calculate, Field, Move, Pokemon } from "@calc"

describe("computeAttack — Power Trick on the attacker's side", () => {
  const blissey = () => new Pokemon("Blissey", { sps: { hp: 32 } })
  const garchomp = () => new Pokemon("Garchomp", { sps: { atk: 32, spa: 32, def: 32 }, nature: "Adamant" })
  const powerTrickField = () => new Field({ attackerSide: { isPowerTrick: true } })

  it("swaps Atk and Def for a regular physical move", () => {
    const result = calculate(garchomp(), blissey(), new Move("Earthquake"), powerTrickField())

    expect(result.description()).toEqual("32 Atk (Def) Garchomp with Power Trick Earthquake (Single Target) vs. 32 HP / 0 Def Blissey: 276-325 (76.2 - 89.7%) -- guaranteed 2HKO")
  })

  it("swaps Atk and Def for Body Press, which attacks with Def", () => {
    const result = calculate(garchomp(), blissey(), new Move("Body Press"), powerTrickField())

    expect(result.description()).toEqual("32+ Def (Atk) Garchomp with Power Trick Body Press vs. 32 HP / 0 Def Blissey: 400-472 (110.4 - 130.3%) -- guaranteed OHKO")
  })

  it("leaves a special move untouched, since Power Trick only swaps Atk and Def", () => {
    const result = calculate(garchomp(), blissey(), new Move("Flamethrower"), powerTrickField())

    expect(result.description()).toEqual("32- SpA Garchomp Flamethrower vs. 32 HP / 0 SpD Blissey: 27-32 (7.4 - 8.8%)")
  })

  it("leaves Foul Play untouched, since it uses the defender's Atk instead", () => {
    const result = calculate(garchomp(), blissey(), new Move("Foul Play"), powerTrickField())

    expect(result.description()).toEqual("0 Atk Garchomp Foul Play vs. 32 HP / 0 Def Blissey: 36-43 (9.9 - 11.8%) -- possible 9HKO")
  })
})
