import { computed, effect, inject, Injectable } from "@angular/core"
import { getState, patchState, signalStore, withHooks, withState } from "@ngrx/signals"
import { NEUTRAL_OPPONENT_CONDITIONS, OpponentConditions } from "@multicalc/probability-calc"
import { ActiveFieldService } from "@store/active-field.service"
import { CalcStore } from "@store/calc-store"
import { contextFieldData } from "@store/utils/context-field-data"
import { readGameData, writeGameData } from "@store/utils/user-data-storage"

type OpponentAbility = "sandVeil" | "snowCloak" | "tangledFeet"

const OPPONENT_CONTEXT = "probability-opponent"
const NO_ABILITY: Record<OpponentAbility, boolean> = { sandVeil: false, snowCloak: false, tangledFeet: false }

function initialConditions(): OpponentConditions {
  const sharedConditions = inject(ActiveFieldService).fieldDataFor(OPPONENT_CONTEXT)

  return { ...NEUTRAL_OPPONENT_CONDITIONS, ...(sharedConditions ?? contextFieldData(readGameData()?.fields, OPPONENT_CONTEXT)) }
}

@Injectable()
export class AccuracyConditionsStore extends signalStore(
  { protectedState: false },
  withState(initialConditions),
  withHooks({
    onInit(store) {
      const calcStore = inject(CalcStore)

      effect(() => {
        const conditions = getState(store)

        if (!calcStore.updateLocalStorage()) return

        writeGameData({ fields: { ...readGameData()?.fields, [OPPONENT_CONTEXT]: conditions } })
      })
    }
  })
) {
  readonly conditions = computed((): OpponentConditions => getState(this))

  updateEvasionStage(evasionStage: number) {
    patchState(this, () => ({ evasionStage }))
  }

  toggleBrightPowder() {
    patchState(this, () => ({ brightPowder: !this.brightPowder() }))
  }

  toggleSandVeil() {
    this.toggleAbility("sandVeil")
  }

  private toggleAbility(ability: OpponentAbility) {
    patchState(this, () => ({ ...NO_ABILITY, [ability]: !this[ability]() }))
  }

  toggleSnowCloak() {
    this.toggleAbility("snowCloak")
  }

  toggleTangledFeet() {
    this.toggleAbility("tangledFeet")
  }

  toggleTargetAlreadyMoved() {
    patchState(this, () => ({ targetAlreadyMoved: !this.targetAlreadyMoved() }))
  }
}
