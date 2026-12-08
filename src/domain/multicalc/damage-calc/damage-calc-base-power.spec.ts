import { DamageCalc } from "@multicalc/damage-calc/damage-calc"
import { Field } from "@multicalc/model/field"
import { Move } from "@multicalc/model/move"
import { MoveSet } from "@multicalc/model/moveset"
import { Pokemon } from "@multicalc/model/pokemon"

describe("Base power shown for a move", () => {
  const damageCalc = new DamageCalc()
  const field = new Field()

  it("should lower Eruption with the HP percentage of the Pokémon", () => {
    const eruption = new Move("Eruption")
    const typhlosion = new Pokemon("Typhlosion", { hpPercentage: 50 })

    expect(damageCalc.basePower(typhlosion, eruption, field)).toBe(75)
  })

  it("should raise Last Respects with the allies fainted", () => {
    const lastRespects = new Move("Last Respects", { alliesFainted: "2" })
    const basculegion = new Pokemon("Basculegion", {})

    expect(damageCalc.basePower(basculegion, lastRespects, field)).toBe(150)
  })

  it("should carry the base power against the target in every result", () => {
    const moveSet = new MoveSet(new Move("Low Kick"), new Move("Protect"), new Move("Extreme Speed"), new Move("Dragon Claw"))
    const dragonite = new Pokemon("Dragonite", { moveSet })

    const results = damageCalc.calcDamageAllAttacks(dragonite, new Pokemon("Tyranitar", {}), field, true)

    expect(results.map(result => result.basePower)).toEqual([120, undefined, 80, 80])
  })
})
