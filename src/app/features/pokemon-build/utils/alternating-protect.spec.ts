import { Field, FieldSide } from "@multicalc/model"
import { alternatingProtectSides } from "@features/pokemon-build/utils/alternating-protect"

const field = (attackerProtects: boolean, defenderProtects: boolean) => new Field({ attackerSide: new FieldSide({ isAlternatingProtect: attackerProtects }), defenderSide: new FieldSide({ isAlternatingProtect: defenderProtects }) })

describe("alternatingProtectSides", () => {
  it("should read the Defender column for both roles outside One vs One", () => {
    const sides = alternatingProtectSides(field(false, true), false, false)

    expect(sides).toEqual({ defending: true, target: true })
  })

  it("should ignore the Attacker column outside One vs One", () => {
    const sides = alternatingProtectSides(field(true, false), false, true)

    expect(sides).toEqual({ defending: false, target: false })
  })

  it("should read the left side as its own and the right side as the target for the left Pokémon", () => {
    const sides = alternatingProtectSides(field(true, false), true, false)

    expect(sides).toEqual({ defending: true, target: false })
  })

  it("should read the right side as its own and the left side as the target for the right Pokémon", () => {
    const sides = alternatingProtectSides(field(true, false), true, true)

    expect(sides).toEqual({ defending: false, target: true })
  })
})
