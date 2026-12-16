import { calculate, Field, Move, Pokemon, retaliates } from "@calc"

describe("retaliation — Counter, Mirror Coat, Metal Burst and Comeuppance return the damage taken", () => {
  const sneasler = (options: { itemOn?: boolean; curHP?: number } = {}) => new Pokemon("Sneasler", { item: "Focus Sash", itemOn: options.itemOn ?? true, curHP: options.curHP })
  const dondozo = () => new Pokemon("Dondozo", { sps: { atk: 32 }, nature: "Adamant" })
  const rolls = (value: number) => Array(16).fill(value)
  const returned = (moveName: string, damageTaken: number[], defender = dondozo()) => calculate(sneasler(), defender, new Move(moveName, { damageTaken }), new Field()).damage

  describe("damage returned", () => {
    it("doubles the damage taken with Counter", () => {
      expect(returned("Counter", rolls(154))).toEqual(rolls(308))
    })

    it("doubles the damage taken with Mirror Coat", () => {
      expect(returned("Mirror Coat", rolls(77))).toEqual(rolls(154))
    })

    it("returns one and a half times the damage taken, rounded down, with Metal Burst and Comeuppance", () => {
      expect([returned("Metal Burst", rolls(101)), returned("Comeuppance", rolls(101))]).toEqual([rolls(151), rolls(151)])
    })

    it("orders the returned rolls from the lowest", () => {
      expect(returned("Counter", [100, 120, 0])).toEqual([0, 200, 240])
    })

    it("does not affect a Ghost-type target with Counter", () => {
      expect(returned("Counter", rolls(154), new Pokemon("Gengar"))).toEqual(0)
    })

    it("deals no damage without the damage taken", () => {
      expect(calculate(sneasler(), dondozo(), new Move("Counter"), new Field()).damage).toEqual(0)
    })

    it("only retaliates with the four retaliation moves", () => {
      expect(["Counter", "Mirror Coat", "Metal Burst", "Comeuppance", "Close Combat"].map(retaliates)).toEqual([true, true, true, true, false])
    })
  })

  describe("damage taken from the opponent's move", () => {
    const earthquake = (defender = sneasler()) => calculate(dondozo(), defender, new Move("Earthquake"), new Field())

    it("takes the HP lost down to 1 when Focus Sash holds", () => {
      const defender = sneasler()

      expect(earthquake(defender).damageTakenBy(new Move("Counter"))).toEqual(rolls(defender.maxHp() - 1))
    })

    it("takes nothing when the hit knocks the Pokémon out first", () => {
      expect(earthquake(sneasler({ itemOn: false })).damageTakenBy(new Move("Counter"))).toEqual(rolls(0))
    })

    it("takes nothing on the rolls that knock the Pokémon out", () => {
      const bulldoze = (defender: Pokemon) => calculate(dondozo(), defender, new Move("Bulldoze"), new Field())
      const full = bulldoze(sneasler({ itemOn: false })).damage as number[]
      const curHP = Math.floor((full[0] + full[15]) / 2)

      const taken = bulldoze(sneasler({ itemOn: false, curHP })).damageTakenBy(new Move("Counter"))

      expect(taken).toEqual(full.map(roll => (roll < curHP ? roll : 0)))
    })

    it("only reacts to physical moves with Counter and to special moves with Mirror Coat", () => {
      const special = calculate(dondozo(), sneasler(), new Move("Surf"), new Field())

      expect([earthquake().damageTakenBy(new Move("Mirror Coat")), special.damageTakenBy(new Move("Counter"))]).toEqual([undefined, undefined])
    })

    it("reacts to both categories with Metal Burst", () => {
      const special = calculate(dondozo(), sneasler(), new Move("Surf"), new Field())

      expect(special.damageTakenBy(new Move("Metal Burst"))).toEqual(special.damage)
    })

    it("does not react to a status move", () => {
      const status = calculate(dondozo(), sneasler(), new Move("Protect"), new Field())

      expect(status.damageTakenBy(new Move("Metal Burst"))).toBeUndefined()
    })

    it("takes only the last hit of a multi-hit move", () => {
      const result = calculate(new Pokemon("Garchomp"), new Pokemon("Blissey", { sps: { hp: 32, def: 32 } }), new Move("Bonemerang"), new Field())

      expect(result.damageTakenBy(new Move("Counter"))).toEqual((result.damage as number[][])[1])
    })

    it("takes only the first use of a move used in a row", () => {
      const blissey = new Pokemon("Blissey", { sps: { hp: 32, def: 32 } })
      const once = calculate(dondozo(), blissey, new Move("Wave Crash"), new Field())

      const result = calculate(dondozo(), blissey, new Move("Wave Crash", { timesUsed: 2 }), new Field())

      expect(result.damageTakenBy(new Move("Counter"))).toEqual(once.damage)
    })
  })
})
