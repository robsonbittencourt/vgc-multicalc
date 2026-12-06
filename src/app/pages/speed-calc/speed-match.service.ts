import { inject, Injectable } from "@angular/core"
import { translateTo } from "@app/i18n/ui-text"
import { CalcStore } from "@store/calc-store"
import { LanguageStore } from "@store/language-store"
import { localizedName, pokemonDisplayName } from "@data/i18n/localized-names"
import { Field, Pokemon } from "@multicalc/model"
import { getFinalSpeed } from "@multicalc/stat-calc"
import { SpeedSpOptimizer } from "@multicalc/speed-calc"
import { spsToEvs } from "@multicalc/utils"
import { Stats } from "@multicalc/types"

const MAX_TOTAL_SPS = 66

export type SpeedMatchOutcome = {
  status: "applied" | "unreachable" | "insufficient" | "ignored"
  message: string
}

type BudgetPlan = {
  fits: boolean
  needed: number
  free: number
  unit: string
  speedSp: number
}

@Injectable({
  providedIn: "root"
})
export class SpeedMatchService {
  private store = inject(CalcStore)
  private languageStore = inject(LanguageStore)
  private optimizer = new SpeedSpOptimizer()

  matchSpeed(activePokemonId: string, target: Pokemon, field: Field): SpeedMatchOutcome {
    const active = this.store.findPokemonById(activePokemonId)

    if (target.id === active.id) {
      return { status: "ignored", message: "" }
    }

    const language = this.languageStore.language()
    const translate = translateTo(language)
    const name = pokemonDisplayName(active.name, language)
    const targetName = pokemonDisplayName(target.name, language)
    const targetSpeed = getFinalSpeed(target, field, false)
    const result = this.optimizer.outspeed(active, targetSpeed, field, true)

    if (!result.outspeeds || result.speedSp == null) {
      return { status: "unreachable", message: translate("{name} can't outspeed {target} with a legal spread", { name, target: targetName }) }
    }

    const plan = this.budgetPlan(active, result.speedSp)

    if (!plan.fits) {
      return { status: "insufficient", message: translate("Not enough {unit} to outspeed {target}: needs {needed}, {free} free", { unit: plan.unit, target: targetName, needed: plan.needed, free: plan.free }) }
    }

    this.store.evs(active.id, spsToEvs({ ...active.sps, spe: plan.speedSp }))

    const params = { name, target: targetName, needed: plan.needed, unit: plan.unit }

    if (!result.natureChanged) {
      return { status: "applied", message: translate("{name} set to outspeed {target} ({needed} {unit})", params) }
    }

    this.store.nature(active.id, result.nature)

    return { status: "applied", message: translate("{name} set to outspeed {target} ({needed} {unit}, {nature})", { ...params, nature: localizedName("natures", result.nature, language) }) }
  }

  private budgetPlan(pokemon: Pokemon, neededSps: number): BudgetPlan {
    const freeSps = MAX_TOTAL_SPS - (totalSps(pokemon.sps) - pokemon.sps.spe)

    return { fits: neededSps <= freeSps, needed: neededSps, free: freeSps, unit: "SP", speedSp: neededSps }
  }
}

function totalSps(sps: Stats): number {
  return sps.hp + sps.atk + sps.def + sps.spa + sps.spd + sps.spe
}
