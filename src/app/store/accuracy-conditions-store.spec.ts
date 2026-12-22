import { provideZonelessChangeDetection, signal } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { NEUTRAL_OPPONENT_CONDITIONS } from "@multicalc/probability-calc"
import { AccuracyConditionsStore } from "@store/accuracy-conditions-store"
import { ActiveFieldService } from "@store/active-field.service"
import { CalcStore } from "@store/calc-store"

describe("AccuracyConditionsStore", () => {
  const updateLocalStorage = signal(true)

  beforeEach(() => {
    localStorage.clear()
    updateLocalStorage.set(true)

    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), AccuracyConditionsStore, { provide: CalcStore, useValue: { updateLocalStorage } }]
    })
  })

  afterEach(() => {
    localStorage.clear()
  })

  function savedFields() {
    return JSON.parse(localStorage.getItem("userData") ?? "{}").champions?.fields
  }

  describe("conditions", () => {
    it("should start with neutral conditions", () => {
      const store = TestBed.inject(AccuracyConditionsStore)

      const conditions = store.conditions()

      expect(conditions).toEqual(NEUTRAL_OPPONENT_CONDITIONS)
    })

    it("should update the evasion stage", () => {
      const store = TestBed.inject(AccuracyConditionsStore)

      store.updateEvasionStage(2)

      expect(store.conditions().evasionStage).toBe(2)
    })

    it("should toggle Bright Powder and target already moved on", () => {
      const store = TestBed.inject(AccuracyConditionsStore)

      store.toggleBrightPowder()
      store.toggleTargetAlreadyMoved()

      const conditions = store.conditions()

      expect(conditions.brightPowder).toBe(true)
      expect(conditions.targetAlreadyMoved).toBe(true)
    })

    it("should toggle Bright Powder off when toggled twice", () => {
      const store = TestBed.inject(AccuracyConditionsStore)

      store.toggleBrightPowder()
      store.toggleBrightPowder()

      expect(store.conditions().brightPowder).toBe(false)
    })
  })

  describe("opponent ability", () => {
    it("should turn the previous ability off when another one is turned on", () => {
      const store = TestBed.inject(AccuracyConditionsStore)

      store.toggleSandVeil()
      store.toggleSnowCloak()

      expect(store.conditions()).toEqual({ ...NEUTRAL_OPPONENT_CONDITIONS, snowCloak: true })

      store.toggleTangledFeet()

      expect(store.conditions()).toEqual({ ...NEUTRAL_OPPONENT_CONDITIONS, tangledFeet: true })

      store.toggleSandVeil()

      expect(store.conditions()).toEqual({ ...NEUTRAL_OPPONENT_CONDITIONS, sandVeil: true })
    })

    it("should turn the ability off when toggled twice", () => {
      const store = TestBed.inject(AccuracyConditionsStore)

      store.toggleSandVeil()
      store.toggleSandVeil()

      expect(store.conditions()).toEqual(NEUTRAL_OPPONENT_CONDITIONS)
    })

    it("should keep Bright Powder and the evasion stage when the ability changes", () => {
      const store = TestBed.inject(AccuracyConditionsStore)
      store.toggleBrightPowder()
      store.updateEvasionStage(1)

      store.toggleSnowCloak()

      expect(store.conditions()).toEqual({ ...NEUTRAL_OPPONENT_CONDITIONS, brightPowder: true, evasionStage: 1, snowCloak: true })
    })
  })

  describe("storage", () => {
    it("should save the conditions beside the other fields", () => {
      localStorage.setItem("userData", JSON.stringify({ champions: { fields: { probability: { weather: "Sand" } } } }))
      const store = TestBed.inject(AccuracyConditionsStore)

      store.toggleSandVeil()
      TestBed.tick()

      expect(savedFields()).toEqual({ probability: { weather: "Sand" }, "probability-opponent": { ...NEUTRAL_OPPONENT_CONDITIONS, sandVeil: true } })
    })

    it("should restore the saved conditions", () => {
      localStorage.setItem("userData", JSON.stringify({ champions: { fields: { "probability-opponent": { evasionStage: 1, brightPowder: true } } } }))

      const store = TestBed.inject(AccuracyConditionsStore)

      expect(store.conditions()).toEqual({ ...NEUTRAL_OPPONENT_CONDITIONS, evasionStage: 1, brightPowder: true })
    })

    it("should use the conditions of a shared link instead of the saved ones", () => {
      localStorage.setItem("userData", JSON.stringify({ champions: { fields: { "probability-opponent": { evasionStage: 1 } } } }))
      TestBed.inject(ActiveFieldService).initialFieldData.set({ "probability-opponent": { evasionStage: 3 } })

      const store = TestBed.inject(AccuracyConditionsStore)

      expect(store.conditions().evasionStage).toBe(3)
    })

    it("should not save the conditions while a shared link is open", () => {
      updateLocalStorage.set(false)
      const store = TestBed.inject(AccuracyConditionsStore)

      store.toggleBrightPowder()
      TestBed.tick()

      expect(savedFields()).toBeUndefined()
    })
  })
})
