import { MAX_SPS_PER_STAT } from "@multicalc/utils"
import { Field } from "@multicalc/model/field"
import { Pokemon } from "@multicalc/model/pokemon"
import { Target } from "@multicalc/model/target"
import { SurvivalThreshold } from "@multicalc/sp-optimizer/internal/sp-optimizer-types"
import { Category } from "@multicalc/model/move"
import { SurvivalChecker } from "./survival-checker"
import { DamageCalc } from "@multicalc/damage-calc/damage-calc"

export type AttackerPriorityResult = {
  physical: SurvivalAnalysis
  special: SurvivalAnalysis
}

type SurvivalAnalysis = {
  survivableAttackers: Pokemon[]
  impossibleAttackers: Pokemon[]
  strongestAttacker: Pokemon | null
}

export class AttackerSelector {
  constructor(
    private survivalChecker: SurvivalChecker,
    private damageCalc: DamageCalc
  ) {}

  getPhysicalAttackers(attackers: Pokemon[]): Pokemon[] {
    return this.getAttackersByCategory(attackers, "Physical")
  }

  getSpecialAttackers(attackers: Pokemon[]): Pokemon[] {
    return this.getAttackersByCategory(attackers, "Special")
  }

  private getAttackersByCategory(attackers: Pokemon[], category: Category): Pokemon[] {
    return attackers.filter(attacker => {
      return attacker.moveSet.activeMove.category === category
    })
  }

  determinePriority(physicalAttackers: Pokemon[], specialAttackers: Pokemon[], defender: Pokemon, field: Field, threshold: SurvivalThreshold, rollIndex: number, rightIsDefender: boolean): AttackerPriorityResult {
    const defenderWithNoSp = defender.clone({ sps: { hp: 0, def: 0, spd: 0 } })
    const defenderWithMaxPhysical = defender.clone({ sps: { hp: MAX_SPS_PER_STAT, def: MAX_SPS_PER_STAT, spd: 0 } })
    const defenderWithMaxSpecial = defender.clone({ sps: { hp: MAX_SPS_PER_STAT, def: 0, spd: MAX_SPS_PER_STAT } })

    return {
      physical: this.analyzeSurvival(physicalAttackers, defenderWithNoSp, defenderWithMaxPhysical, field, threshold, rollIndex, rightIsDefender),
      special: this.analyzeSurvival(specialAttackers, defenderWithNoSp, defenderWithMaxSpecial, field, threshold, rollIndex, rightIsDefender)
    }
  }

  private analyzeSurvival(attackers: Pokemon[], defenderMin: Pokemon, defenderMax: Pokemon, field: Field, threshold: SurvivalThreshold, rollIndex: number, rightIsDefender: boolean): SurvivalAnalysis {
    let strongestAttacker: Pokemon | null = null
    let maxDamage = 0
    const survivableAttackers: Pokemon[] = []
    const impossibleAttackers: Pokemon[] = []

    for (const attacker of attackers) {
      const survivesWithMin = this.survivalChecker.checkSurvival(attacker, defenderMin, field, threshold, rollIndex, rightIsDefender)
      const survivesWithMax = this.survivalChecker.checkSurvival(attacker, defenderMax, field, threshold, rollIndex, rightIsDefender)
      const survives = !survivesWithMin && survivesWithMax

      if (survives) {
        survivableAttackers.push(attacker)
      } else if (!survivesWithMax) {
        impossibleAttackers.push(attacker)
      }

      const damage = this.damageCalc.calculateResult(attacker, defenderMax, attacker.move, field, rightIsDefender).damageWithRemainingUntilTurn(1, rollIndex)

      if (survivesWithMax && damage < defenderMax.hp && damage > maxDamage) {
        maxDamage = damage
        strongestAttacker = attacker
      }
    }

    return { strongestAttacker, survivableAttackers, impossibleAttackers }
  }

  defensiveNatures(defender: Pokemon): { defNature: string; spdNature: string } {
    const moves = [defender.moveSet.move1, defender.moveSet.move2, defender.moveSet.move3, defender.moveSet.move4]

    const physicalMoves = moves.filter(move => move.category === "Physical" && move.name !== "Struggle").length
    const specialMoves = moves.filter(move => move.category === "Special").length

    const hasMorePhysicalMoves = physicalMoves > specialMoves

    return {
      defNature: hasMorePhysicalMoves ? "Impish" : "Bold",
      spdNature: hasMorePhysicalMoves ? "Careful" : "Calm"
    }
  }

  findStrongestDoubleTarget(defender: Pokemon, targets: Target[], field: Field, threshold: SurvivalThreshold, rollIndex: number, rightIsDefender: boolean): { attacker1: Pokemon; attacker2: Pokemon; maxDamage: number } | null {
    const defenderWithNoSp = defender.clone({ sps: { hp: 0, def: 0, spd: 0 } })
    const defenderWithMax = defender.clone({ sps: { hp: MAX_SPS_PER_STAT, def: MAX_SPS_PER_STAT, spd: MAX_SPS_PER_STAT } })
    let strongestAttacker1: Pokemon | null = null
    let strongestAttacker2: Pokemon | null = null
    let maxDamage = 0

    for (const target of targets) {
      if (target.secondPokemon) {
        const survivesWithMax = this.survivalChecker.checkSurvivalAgainstTwoAttackers(target.pokemon, target.secondPokemon, defenderWithMax, field, threshold, rollIndex, rightIsDefender)
        if (!survivesWithMax) continue

        const multiResult = this.damageCalc.calcDamageValueForTwoAttackers(target.pokemon, target.secondPokemon, defenderWithNoSp, field, rightIsDefender)
        const combinedDamage = multiResult.damageWithRemainingUntilTurn(1, rollIndex)

        if (combinedDamage > maxDamage) {
          maxDamage = combinedDamage
          strongestAttacker1 = target.pokemon
          strongestAttacker2 = target.secondPokemon
        }
      }
    }

    if (!strongestAttacker1 || !strongestAttacker2) return null

    return {
      attacker1: strongestAttacker1,
      attacker2: strongestAttacker2,
      maxDamage
    }
  }
}
