import { calculateMulti, Field, Move, Pokemon } from "@calc"

describe("MultiResult", () => {
  const magikarp = () => new Pokemon("Magikarp", { sps: { atk: 0 }, nature: "Bold" })
  const tackle = () => new Move("Tackle")

  const afterTurnOf = (defender: Pokemon) => calculateMulti(magikarp(), magikarp(), tackle(), tackle(), defender, new Field()).afterTurn()

  describe("badly poison across combined attackers", () => {
    const pikachu = () => new Pokemon("Pikachu")
    const quickAttack = () => new Move("Quick Attack")
    const badlyPoisonedBlissey = () => new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, status: "tox", toxicCounter: 1 })

    it("counts the toxic residual once per turn, not once per attacker", () => {
      const single = calculateMulti(pikachu(), pikachu(), quickAttack(), new Move("Splash"), badlyPoisonedBlissey(), new Field())
      const combined = calculateMulti(pikachu(), pikachu(), quickAttack(), quickAttack(), badlyPoisonedBlissey(), new Field())

      expect(single.getHKO()).toEqual("guaranteed 5HKO after toxic damage")
      expect(combined.getHKO()).toEqual("guaranteed 4HKO after toxic damage")
      expect(combined.hitsToKo()).toEqual(4)
    })

    it("advances the toxic counter per turn, not per damage row", () => {
      const combined = calculateMulti(pikachu(), pikachu(), quickAttack(), quickAttack(), badlyPoisonedBlissey(), new Field())

      expect(combined.survivesHits(3)).toBe(true)
      expect(combined.survivesHits(4)).toBe(false)
    })

    it("reports the KO chance of the requested turn", () => {
      const combined = calculateMulti(pikachu(), pikachu(), quickAttack(), quickAttack(), badlyPoisonedBlissey(), new Field())

      expect([0, 3, 4].map(hits => combined.koChanceWithin(hits))).toEqual([0, 0, 1])
    })

    it("ignores the toxic damage of a Poison Heal defender", () => {
      const gliscor = (status: "tox" | "psn") => new Pokemon("Gliscor", { sps: { hp: 32 }, ability: "Poison Heal", status, toxicCounter: 3 })
      const combined = (status: "tox" | "psn") =>
        calculateMulti(new Pokemon("Rillaboom", { sps: { atk: 32 } }), new Pokemon("Pikachu", { sps: { atk: 32 } }), new Move("Body Slam"), new Move("Body Slam"), gliscor(status), new Field({ gameType: "Doubles" }))

      expect(combined("tox").getHKO()).toEqual("0.1% chance to 3HKO after Poison Heal")
      expect([1, 2, 3].map(hits => combined("tox").koChanceWithin(hits))).toEqual([0, 0, 0.0000073909759521484375])
      expect([1, 2, 3].map(hits => combined("psn").koChanceWithin(hits))).toEqual([0, 0, 0.0000073909759521484375])
    })

    it("drains the HP over turns with the growing toxic residual", () => {
      const defender = new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, status: "tox", toxicCounter: 1 })

      const afterTurn = calculateMulti(pikachu(), pikachu(), quickAttack(), quickAttack(), defender, new Field()).afterTurn()

      expect(afterTurn.afterTurnData.slice(0, 3)).toEqual([
        { turn: 1, residualDelta: -22, hp: 294 },
        { turn: 2, residualDelta: -44, hp: 204 },
        { turn: 3, residualDelta: -66, hp: 92 }
      ])
    })
  })

  describe("koChanceLowerBound", () => {
    it("never rises above the KO chance when a badly poisoned defender holds a Sitrus Berry", () => {
      const dondozo = new Pokemon("Dondozo", { sps: { hp: 0, def: 32, spd: 32 }, nature: "Impish", item: "Sitrus Berry", status: "tox", toxicCounter: 1 })

      const combined = calculateMulti(new Pokemon("Incineroar", { sps: { atk: 32 } }), new Pokemon("Pikachu", { sps: { atk: 32 } }), new Move("Flare Blitz"), new Move("Body Slam"), dondozo, new Field({ gameType: "Doubles" }))

      expect(combined.koChanceWithin(3)).toEqual(0)
      expect(combined.koChanceLowerBound(3, 15)).toEqual(0)
    })
  })

  describe("hitsToKo", () => {
    it("never KOs when it takes ten turns or more", () => {
      const defender = new Pokemon("Blissey", { sps: { hp: 32, def: 32 }, nature: "Bold" })

      const result = calculateMulti(magikarp(), magikarp(), tackle(), tackle(), defender, new Field())

      expect(result.getHKO()).toEqual("10HKO or more")
      expect(result.hitsToKo()).toEqual(Infinity)
    })
  })

  describe("afterTurn", () => {
    it("caps the recovered HP at the defender's maximum", () => {
      const defender = new Pokemon("Blissey", { item: "Leftovers", sps: { hp: 32, def: 32 } })

      const afterTurn = afterTurnOf(defender)

      expect(afterTurn.afterTurnData.slice(0, 3)).toEqual([
        { turn: 1, residualDelta: 18, hp: 362 },
        { turn: 2, residualDelta: 18, hp: 362 },
        { turn: 3, residualDelta: 18, hp: 362 }
      ])
    })

    it("limits the simulated end of turn recovery to the HP the defender actually lost", () => {
      const defender = new Pokemon("Archaludon", { sps: { hp: 32, def: 1 }, ability: "Stamina", item: "Leftovers" })

      const afterTurn = calculateMulti(magikarp(), magikarp(), tackle(), tackle(), defender, new Field({ gameType: "Doubles" })).afterTurn()

      expect(afterTurn.afterTurnData.slice(0, 2)).toEqual([
        { turn: 1, residualDelta: 4, hp: 197 },
        { turn: 2, residualDelta: 4, hp: 197 }
      ])
    })

    it("stops on the turn the defender faints from the burn instead of the attacks", () => {
      const defender = new Pokemon("Blissey", { status: "brn", sps: { hp: 0, def: 32 }, curHP: 30 })

      const afterTurn = afterTurnOf(defender)

      expect(afterTurn.afterTurnData).toEqual([{ turn: 1, residualDelta: -12, hp: 0 }])
    })

    it("stops on the turn the defender faints from toxic damage", () => {
      const defender = new Pokemon("Blissey", { status: "tox", toxicCounter: 1, sps: { hp: 0, def: 32 }, curHP: 20 })

      const afterTurn = afterTurnOf(defender)

      expect(afterTurn.afterTurnData).toEqual([{ turn: 1, residualDelta: -2, hp: 0 }])
    })

    it("leaves the defender alone while the toxic counter has not started", () => {
      const defender = new Pokemon("Blissey", { status: "tox", sps: { hp: 0, def: 32 }, curHP: 20 })

      const afterTurn = afterTurnOf(defender)

      expect(afterTurn.afterTurnData).toEqual([
        { turn: 1, residualDelta: 0, hp: 2 },
        { turn: 2, residualDelta: 0, hp: 0 }
      ])
    })
  })
})
