import { RollLevelConfig } from "@multicalc/damage-calc/roll-level-config"
import { Field } from "@multicalc/model/field"
import { Pokemon } from "@multicalc/model/pokemon"
import { Target } from "@multicalc/model/target"
import { OptimizationResult, SurvivalThreshold } from "./internal/sp-optimizer-types"
import { SpreadOptimizer } from "./internal/spread-optimizer"

export class DefensiveSpOptimizer {
  private spreadOptimizer = new SpreadOptimizer()

  optimize(
    defender: Pokemon,
    targets: Target[],
    field: Field,
    updateNature = false,
    keepOffensiveSps = false,
    threshold: SurvivalThreshold = 2,
    rollIndex = RollLevelConfig.HIGH_ROLL_INDEX,
    rightIsDefender = true,
    successChance = 1
  ): OptimizationResult {
    return this.spreadOptimizer.optimize(defender.withoutEndure(), targets, field, updateNature, keepOffensiveSps, threshold, rollIndex, rightIsDefender, successChance)
  }
}
