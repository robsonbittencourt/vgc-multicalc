import { Ability } from "@multicalc/model/ability"
import { statusAfterItemChange, withOrbStatus } from "@multicalc/model/orb-status"
import { Pokemon } from "@multicalc/model/pokemon"
import { Status } from "@multicalc/model/status"

describe("Orb Status", () => {
  describe("withOrbStatus", () => {
    it("should badly poison the holder of the Toxic Orb at the first toxic turn", () => {
      const zangoose = new Pokemon("Zangoose", { item: "Toxic Orb", ability: new Ability("Toxic Boost") })

      const result = withOrbStatus(zangoose)

      expect(result.status).toBe(Status.BADLY_POISON)
      expect(result.toxicCounter).toBe(1)
      expect(result.id).toBe(zangoose.id)
    })

    it("should burn the holder of the Flame Orb", () => {
      const ursaluna = new Pokemon("Ursaluna", { item: "Flame Orb", ability: new Ability("Guts") })

      const result = withOrbStatus(ursaluna)

      expect(result.status).toBe(Status.BURN)
    })

    it("should return the same Pokémon when it holds no status orb", () => {
      const zangoose = new Pokemon("Zangoose", { item: "Leftovers", ability: new Ability("Toxic Boost") })

      const result = withOrbStatus(zangoose)

      expect(result).toBe(zangoose)
    })

    it("should keep the status the holder already has", () => {
      const ursaluna = new Pokemon("Ursaluna", { item: "Flame Orb", ability: new Ability("Guts"), status: Status.PARALYSIS })

      const result = withOrbStatus(ursaluna)

      expect(result.status).toBe(Status.PARALYSIS)
    })

    it.each([
      ["Toxic Orb", "Seviper", "Infiltrator"],
      ["Toxic Orb", "Heatran", "Flash Fire"],
      ["Toxic Orb", "Zangoose", "Immunity"],
      ["Toxic Orb", "Garganacl", "Purifying Salt"],
      ["Toxic Orb", "Komala", "Comatose"],
      ["Toxic Orb", "Rapidash-Galar", "Pastel Veil"],
      ["Flame Orb", "Arcanine", "Intimidate"],
      ["Flame Orb", "Araquanid", "Water Bubble"],
      ["Flame Orb", "Wailord", "Water Veil"],
      ["Flame Orb", "Baxcalibur", "Thermal Exchange"],
      ["Flame Orb", "Garganacl", "Purifying Salt"],
      ["Flame Orb", "Komala", "Comatose"]
    ])("should not let the %s affect %s with %s", (item, name, ability) => {
      const pokemon = new Pokemon(name, { item, ability: new Ability(ability) })

      const result = withOrbStatus(pokemon)

      expect(result.status).toBe(Status.HEALTHY)
    })

    it("should not poison a holder whose second type is immune", () => {
      const pokemon = new Pokemon("Gengar", { item: "Toxic Orb", ability: new Ability("Cursed Body") })

      const result = withOrbStatus(pokemon)

      expect(result.status).toBe(Status.HEALTHY)
    })
  })

  describe("statusAfterItemChange", () => {
    it("should heal the status left by the previous orb", () => {
      const zangoose = new Pokemon("Zangoose", { item: "Leftovers", status: Status.BADLY_POISON })

      expect(statusAfterItemChange(zangoose, "Toxic Orb")).toBe(Status.HEALTHY)
    })

    it("should replace the status of the previous orb with the one of the new orb", () => {
      const ursaluna = new Pokemon("Ursaluna", { item: "Flame Orb", ability: new Ability("Guts"), status: Status.BADLY_POISON })

      expect(statusAfterItemChange(ursaluna, "Toxic Orb")).toBe(Status.BURN)
    })

    it("should keep a status the previous orb does not cause", () => {
      const ursaluna = new Pokemon("Ursaluna", { item: "Leftovers", status: Status.PARALYSIS })

      expect(statusAfterItemChange(ursaluna, "Flame Orb")).toBe(Status.PARALYSIS)
    })

    it("should keep the status when the previous item is not a status orb", () => {
      const ursaluna = new Pokemon("Ursaluna", { item: "Toxic Orb", status: Status.BURN })

      expect(statusAfterItemChange(ursaluna, "Leftovers")).toBe(Status.BURN)
    })
  })
})
