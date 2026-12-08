import { FieldSide } from "@multicalc/model"
import { Weather } from "@multicalc/types"
import { initialFieldState } from "./initial-field-state"

describe("initialFieldState", () => {
  const mockDefault = {
    updateLocalStorage: true,
    weather: null,
    terrain: null,
    isBeadsOfRuin: false,
    isSwordOfRuin: false,
    isTabletsOfRuin: false,
    isVesselOfRuin: false,
    isMagicRoom: false,
    isWonderRoom: false,
    isGravity: false,
    isTrickRoom: false,
    isNeutralizingGas: false,
    isUnnerve: false,
    isFairyAura: false,
    attackerSide: new FieldSide(),
    defenderSide: new FieldSide(),
    automaticWeather: null,
    automaticTerrain: null,
    automaticBeadsOfRuinActivated: false,
    automaticSwordOfRuinActivated: false,
    automaticTabletsOfRuinActivated: false,
    automaticVesselOfRuinActivated: false,
    automaticNeutralizingGasActivated: false,
    automaticFairyAuraActivated: false,
    automaticAttackerSteelySpirit: false,
    automaticDefenderSteelySpirit: false,
    availableStrongWeathers: [],
    disabledStrongWeathers: [],
    isAttackerProtected: false,
    isDefenderProtected: false
  }

  beforeEach(() => {
    localStorage.clear()
  })

  it("returns defaultFieldState when localStorage is empty", () => {
    const result = initialFieldState("simple")

    expect(result).toEqual(mockDefault)
  })

  it('sets gameType to "Doubles" if missing in attackerSide and defenderSide', () => {
    const stored = {
      champions: {
        fields: {
          simple: {
            attackerSide: {},
            defenderSide: {}
          }
        }
      }
    }
    localStorage.setItem("userData", JSON.stringify(stored))

    const result = initialFieldState("simple")

    expect(result.attackerSide.gameType).toBe("Doubles")
    expect(result.defenderSide.gameType).toBe("Doubles")
  })

  it("keeps existing gameType values if already defined", () => {
    const stored = {
      champions: {
        fields: {
          simple: {
            attackerSide: { gameType: "Singles" },
            defenderSide: { gameType: "Doubles" }
          }
        }
      }
    }
    localStorage.setItem("userData", JSON.stringify(stored))

    const result = initialFieldState("simple")

    expect(result.attackerSide.gameType).toBe("Singles")
    expect(result.defenderSide.gameType).toBe("Doubles")
  })

  it("migrates old field data to 'simple' context if new structure is missing", () => {
    const oldField = { weather: "Sun" as Weather }
    const stored = { champions: { field: oldField } }
    localStorage.setItem("userData", JSON.stringify(stored))

    const result = initialFieldState("simple")
    expect(result.weather).toBe("Sun")
  })

  it("does not migrate old field data for non-simple context", () => {
    const oldField = { weather: "Sun" as Weather }
    const stored = { champions: { field: oldField } }
    localStorage.setItem("userData", JSON.stringify(stored))

    const result = initialFieldState("team-vs-many")
    expect(result.weather).toBeNull()
  })

  it("loads data from context-specific 'fields' object in localStorage", () => {
    const stored = {
      champions: {
        fields: {
          "many-vs-team": { weather: "Rain" as Weather }
        }
      }
    }
    localStorage.setItem("userData", JSON.stringify(stored))

    const result = initialFieldState("many-vs-team")
    expect(result.weather).toBe("Rain")
  })

  it("loads the field saved before the multi calc screens were split into Team vs Many", () => {
    localStorage.setItem("userData", JSON.stringify({ champions: { fields: { multi: { weather: "Sun" as Weather } } } }))

    const result = initialFieldState("team-vs-many")

    expect(result.weather).toBe("Sun")
  })

  it("prefers the Team vs Many field over the one saved before the screens were split", () => {
    localStorage.setItem("userData", JSON.stringify({ champions: { fields: { multi: { weather: "Sun" as Weather }, "team-vs-many": { weather: "Sand" as Weather } } } }))

    const result = initialFieldState("team-vs-many")

    expect(result.weather).toBe("Sand")
  })

  it("does not load the field saved before the screens were split into Many vs Team", () => {
    localStorage.setItem("userData", JSON.stringify({ champions: { fields: { multi: { weather: "Sun" as Weather } } } }))

    const result = initialFieldState("many-vs-team")

    expect(result).toEqual(mockDefault)
  })
})
