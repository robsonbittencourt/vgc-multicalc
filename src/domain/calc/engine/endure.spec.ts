import { calculate, calculateMulti, Field, Move, Pokemon } from "@calc"

describe("endure — Focus Sash, Focus Band and Sturdy survive a lethal first hit with 1 HP", () => {
  const garchomp = () => new Pokemon("Garchomp", { sps: { atk: 32 }, nature: "Adamant" })
  const sneasler = (options: { item?: "Focus Sash" | "Focus Band"; itemOn?: boolean; curHP?: number } = {}) => new Pokemon("Sneasler", { item: options.item ?? "Focus Sash", itemOn: options.itemOn ?? true, curHP: options.curHP })
  const aggron = (abilityOn = true) => new Pokemon("Aggron", { ability: "Sturdy", abilityOn })
  const earthquake = () => new Move("Earthquake")

  describe("Focus Sash", () => {
    it("turns the OHKO into a 2HKO when it is on and the holder is at full HP", () => {
      const result = calculate(garchomp(), sneasler(), earthquake(), new Field())

      expect(result.koChance().text).toEqual("guaranteed 2HKO")
      expect(result.description()).toContain("Focus Sash Sneasler")
    })

    it("leaves the holder with 1 HP after the first turn", () => {
      const result = calculate(garchomp(), sneasler(), earthquake(), new Field())

      expect(result.afterTurn().remainingHpUntilTurn(1)).toEqual(1)
    })

    it("does nothing while it is off", () => {
      const result = calculate(garchomp(), sneasler({ itemOn: false }), earthquake(), new Field())

      expect(result.koChance().text).toEqual("guaranteed OHKO")
      expect(result.description()).not.toContain("Focus Sash")
    })

    it("does nothing below full HP", () => {
      const result = calculate(garchomp(), sneasler({ curHP: 100 }), earthquake(), new Field())

      expect(result.koChance().text).toEqual("guaranteed OHKO")
      expect(result.afterTurn().remainingHpUntilTurn(1)).toEqual(0)
      expect(result.description()).not.toContain("Focus Sash")
    })

    it("does nothing after Stealth Rock takes the holder below full HP", () => {
      const result = calculate(garchomp(), sneasler(), earthquake(), new Field({ defenderSide: { isSR: true } }))

      expect(result.koChance().text).toEqual("guaranteed OHKO")
      expect(result.description()).not.toContain("Focus Sash")
    })

    it("does nothing under Magic Room", () => {
      const result = calculate(garchomp(), sneasler(), earthquake(), new Field({ isMagicRoom: true }))

      expect(result.koChance().text).toEqual("guaranteed OHKO")
    })

    it("does not stop the second hit of a multi-hit move", () => {
      const result = calculate(garchomp(), sneasler(), new Move("Bonemerang"), new Field())

      expect(result.koChance().text).toEqual("guaranteed OHKO")
    })

    it("does nothing for a holder with 1 max HP", () => {
      const shedinja = new Pokemon("Shedinja", { item: "Focus Sash", itemOn: true })

      const result = calculate(garchomp(), shedinja, new Move("Rock Slide"), new Field())

      expect(result.koChance().text).toEqual("guaranteed OHKO")
      expect(result.description()).not.toContain("Focus Sash")
    })
  })

  describe("Focus Band", () => {
    it("survives the lethal hit at any HP", () => {
      const result = calculate(garchomp(), sneasler({ item: "Focus Band", curHP: 100 }), earthquake(), new Field())

      expect(result.koChance().text).toEqual("guaranteed 2HKO")
      expect(result.afterTurn().remainingHpUntilTurn(1)).toEqual(1)
      expect(result.description()).toContain("Focus Band Sneasler")
    })
  })

  describe("Sturdy", () => {
    it("turns the OHKO into a 2HKO when it is on", () => {
      const result = calculate(garchomp(), aggron(), earthquake(), new Field())

      expect(result.koChance().text).toEqual("guaranteed 2HKO")
      expect(result.description()).toContain("Sturdy")
    })

    it("does nothing while it is off", () => {
      const result = calculate(garchomp(), aggron(false), earthquake(), new Field())

      expect(result.koChance().text).toEqual("guaranteed OHKO")
      expect(result.description()).not.toContain("Sturdy")
    })

    it("is ignored by Mold Breaker", () => {
      const excadrill = new Pokemon("Excadrill", { ability: "Mold Breaker", sps: { atk: 32 }, nature: "Adamant" })

      const result = calculate(excadrill, aggron(), earthquake(), new Field())

      expect(result.koChance().text).toEqual("guaranteed OHKO")
      expect(result.description()).not.toContain("Sturdy")
    })

    it("keeps the berry-reduced damage for the first hit and the full damage for the next", () => {
      const holder = new Pokemon("Aggron", { ability: "Sturdy", abilityOn: true, item: "Shuca Berry" })

      const result = calculate(garchomp(), holder, earthquake(), new Field())

      expect(result.koChance().text).toEqual("guaranteed 2HKO")
    })
  })

  describe("combined attackers", () => {
    it("lets only the first hit of the turn be survived", () => {
      const result = calculateMulti(garchomp(), garchomp(), earthquake(), earthquake(), sneasler(), new Field())

      expect(result.getHKO()).toEqual("guaranteed OHKO")
    })

    it("survives a lethal hit followed by a move that deals no damage", () => {
      const result = calculateMulti(garchomp(), garchomp(), earthquake(), new Move("Splash"), sneasler(), new Field())

      expect(result.getHKO()).toEqual("guaranteed 2HKO")
      expect(result.afterTurn().remainingHpUntilTurn(1)).toEqual(1)
      expect(result.description()).toContain("Focus Sash")
    })

    it("names Sturdy in the combined description", () => {
      const result = calculateMulti(garchomp(), garchomp(), earthquake(), new Move("Splash"), aggron(), new Field())

      expect(result.getHKO()).toEqual("guaranteed 2HKO")
      expect(result.description()).toContain("Sturdy")
    })
  })
})
