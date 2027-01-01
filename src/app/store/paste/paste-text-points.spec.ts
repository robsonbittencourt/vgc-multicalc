import { convertPoints, hidePoints, restorePoints } from "@store/paste/paste-text-points"

describe("paste text points", () => {
  const INCINEROAR = "Incineroar @ Sitrus Berry\nAbility: Intimidate\nLevel: 50\nEVs: 32 HP / 2 Def / 32 SpD\nCareful Nature\n- Fake Out\n- Parting Shot"
  const KINGAMBIT = "Kingambit @ Black Glasses\nAbility: Defiant\nEVs: 28 HP / 32 Atk / 6 SpD\nAdamant Nature\n- Sucker Punch"
  const TEAM = `${INCINEROAR}\n\n${KINGAMBIT}\n`
  const OPEN_INCINEROAR = "Incineroar @ Sitrus Berry\nAbility: Intimidate\nLevel: 50\nCareful Nature\n- Fake Out\n- Parting Shot"
  const OPEN_KINGAMBIT = "Kingambit @ Black Glasses\nAbility: Defiant\nAdamant Nature\n- Sucker Punch"

  describe("hidePoints", () => {
    it("should remove only the spreads and keep them by Pokémon", () => {
      const result = hidePoints(TEAM)

      expect(result.text).toBe(`${OPEN_INCINEROAR}\n\n${OPEN_KINGAMBIT}\n`)
      expect(result.hidden).toEqual({ "incineroar#1": "EVs: 32 HP / 2 Def / 32 SpD", "kingambit#1": "EVs: 28 HP / 32 Atk / 6 SpD" })
    })

    it("should replace the spread already hidden by the one of the new text", () => {
      const result = hidePoints(INCINEROAR, { "incineroar#1": "EVs: 10 HP", "kingambit#1": "EVs: 32 Atk" })

      expect(result.hidden).toEqual({ "incineroar#1": "EVs: 32 HP / 2 Def / 32 SpD", "kingambit#1": "EVs: 32 Atk" })
    })

    it("should forget the hidden spreads when the text is cleared", () => {
      const result = hidePoints("", { "incineroar#1": "EVs: 10 HP" })

      expect(result).toEqual({ text: "", hidden: {} })
    })
  })

  describe("restorePoints", () => {
    it("should give back the original text", () => {
      const { text, hidden } = hidePoints(TEAM)

      expect(restorePoints(text, hidden)).toBe(TEAM)
    })

    it("should follow each Pokémon and keep the edits made while hidden", () => {
      const { hidden } = hidePoints(TEAM)

      const result = restorePoints(`${OPEN_KINGAMBIT}\n\n${OPEN_INCINEROAR.replace("Sitrus Berry", "Safety Goggles")}`, hidden)

      expect(result).toBe(`${KINGAMBIT}\n\n${INCINEROAR.replace("Sitrus Berry", "Safety Goggles")}`)
    })

    it("should tell apart two sets of the same Pokémon", () => {
      const team = `${INCINEROAR}\n\n${INCINEROAR.replace("32 HP / 2 Def / 32 SpD", "20 HP / 14 Atk")}`
      const { text, hidden } = hidePoints(team)

      expect(restorePoints(text, hidden)).toBe(team)
    })

    it("should keep the spread typed while hidden", () => {
      expect(restorePoints(INCINEROAR, { "incineroar#1": "EVs: 10 HP" })).toBe(INCINEROAR)
    })

    it("should add the spread at the end when the set has no nature and no moves", () => {
      expect(restorePoints("Incineroar\nAbility: Intimidate", { "incineroar#1": "EVs: 32 HP" })).toBe("Incineroar\nAbility: Intimidate\nEVs: 32 HP")
    })

    it("should leave a Pokémon without a hidden spread as it is", () => {
      expect(restorePoints(OPEN_INCINEROAR, {})).toBe(OPEN_INCINEROAR)
    })
  })

  describe("convertPoints", () => {
    it("should convert the SPs of the spreads to EVs and back", () => {
      const evs = convertPoints(TEAM, false)

      expect(evs).toBe(TEAM.replace("32 HP / 2 Def / 32 SpD", "252 HP / 12 Def / 252 SpD").replace("28 HP / 32 Atk / 6 SpD", "220 HP / 252 Atk / 44 SpD"))
      expect(convertPoints(evs, true)).toBe(TEAM)
    })

    it("should convert small EVs back to SPs", () => {
      const evs = convertPoints("Incineroar\nEVs: 4 HP / 1 Def", false)

      expect(evs).toBe("Incineroar\nEVs: 28 HP / 4 Def")
      expect(convertPoints(evs, true)).toBe("Incineroar\nEVs: 4 HP / 1 Def")
    })

    it("should keep a text that is already in the chosen unit", () => {
      const evs = "Incineroar\nEVs: 252 HP / 4 Def"

      expect(convertPoints(evs, false)).toBe(evs)
      expect(convertPoints(TEAM, true)).toBe(TEAM)
    })
  })
})
