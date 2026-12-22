import { Field } from "@multicalc/model/field"
import { Move } from "@multicalc/model/move"
import { Pokemon } from "@multicalc/model/pokemon"
import { Weather } from "@multicalc/types"

export interface SingleTargetProbabilities {
  hitAllTurns: number
  hitAtLeastOne: number
  missAllTurns: number
  missAtLeastOne: number
  secondaryAllTurns: number
  secondaryAtLeastOne: number
}

export interface MultiHitProbability {
  hits: number
  chance: number
}

export interface SpreadTargetProbabilities {
  hitBoth: number
  hitAtLeastOne: number
  missBoth: number
  secondaryHitBoth: number
  secondaryHitAtLeastOne: number
}

export interface AccuracyConditions {
  accuracyStage: number
  evasionStage: number
  brightPowder: boolean
  sandVeil: boolean
  snowCloak: boolean
  tangledFeet: boolean
  targetAlreadyMoved: boolean
}

export type OpponentConditions = Omit<AccuracyConditions, "accuracyStage">

type AccuracyModifiers = Omit<AccuracyConditions, "accuracyStage" | "evasionStage">

export const NEUTRAL_OPPONENT_CONDITIONS: OpponentConditions = {
  evasionStage: 0,
  brightPowder: false,
  sandVeil: false,
  snowCloak: false,
  tangledFeet: false,
  targetAlreadyMoved: false
}

export const NEUTRAL_ACCURACY_CONDITIONS: AccuracyConditions = { ...NEUTRAL_OPPONENT_CONDITIONS, accuracyStage: 0 }

const RAIN_ALWAYS_HIT_MOVES = ["Hurricane", "Thunder", "Bleakwind Storm", "Sandsear Storm", "Wildbolt Storm"]
const SUN_LOW_ACCURACY_MOVES = ["Hurricane", "Thunder"]
const ONE_HIT_KO_MOVES = ["Fissure", "Guillotine", "Horn Drill", "Sheer Cold"]
const EVASION_IGNORING_MOVES = ["Chip Away", "Darkest Lariat", "Nihil Light", "Sacred Sword"]
const EVASION_IGNORING_ABILITIES = ["Illuminate", "Keen Eye", "Mind's Eye", "Unaware"]
const ABILITY_IGNORING_MOVES = ["Moongeist Beam", "Photon Geyser", "Sunsteel Strike"]
const ABILITY_IGNORING_ABILITIES = ["Mold Breaker", "Teravolt", "Turboblaze"]
const LOADED_DICE_MIN_HITS = 4
const LOADED_DICE_MAX_HITS = 10

export class MoveProbability {
  calculateSingleTargetProbabilities(move: Move, attempts: number, target: string, attacker: Pokemon, field: Field, conditions: AccuracyConditions = NEUTRAL_ACCURACY_CONDITIONS): SingleTargetProbabilities {
    if (target === "allAdjacentFoes") {
      return this.createEmptySingleTargetProbabilities()
    }

    const accuracyProbability = this.effectiveAccuracy(move, attacker, field, conditions)
    const missProbability = 1 - accuracyProbability

    const hitAllTurnsProbability = Math.pow(accuracyProbability, attempts)
    const missAllTurnsProbability = Math.pow(missProbability, attempts)
    const hitAtLeastOnceProbability = 1 - missAllTurnsProbability
    const missAtLeastOnceProbability = 1 - hitAllTurnsProbability

    const secondaryAccuracyProbability = (move.secondary?.chance ?? 0) / 100
    const secondaryMissProbability = 1 - secondaryAccuracyProbability

    const secondaryHitAllTurnsProbability = Math.pow(secondaryAccuracyProbability, attempts)
    const secondaryMissAllTurnsProbability = Math.pow(secondaryMissProbability, attempts)
    const secondaryHitAtLeastOnceProbability = 1 - secondaryMissAllTurnsProbability

    return {
      hitAllTurns: hitAllTurnsProbability,
      hitAtLeastOne: hitAtLeastOnceProbability,
      missAllTurns: missAllTurnsProbability,
      missAtLeastOne: missAtLeastOnceProbability,
      secondaryAllTurns: secondaryHitAllTurnsProbability,
      secondaryAtLeastOne: secondaryHitAtLeastOnceProbability
    }
  }

  calculateSpreadTargetProbabilities(move: Move, attempts: number, target: string, attacker: Pokemon, field: Field, conditions: AccuracyConditions = NEUTRAL_ACCURACY_CONDITIONS): SpreadTargetProbabilities {
    if (target !== "allAdjacentFoes") {
      return this.createEmptySpreadTargetProbabilities()
    }

    const accuracyProbability = this.effectiveAccuracy(move, attacker, field, conditions)
    const missProbability = 1 - accuracyProbability

    const hitBothSingleTurn = accuracyProbability * accuracyProbability
    const missBothSingleTurn = missProbability * missProbability
    const hitAtLeastOneSingleTurn = 1 - missBothSingleTurn

    const secondaryAccuracyProbability = (move.secondary?.chance ?? 0) / 100
    const secondaryMissProbability = 1 - secondaryAccuracyProbability

    const secondaryHitBothSingleTurn = secondaryAccuracyProbability * secondaryAccuracyProbability
    const secondaryMissBothSingleTurn = secondaryMissProbability * secondaryMissProbability
    const secondaryHitAtLeastOneSingleTurn = 1 - secondaryMissBothSingleTurn

    const hitBothAllTurns = Math.pow(hitBothSingleTurn, attempts)
    const hitAtLeastOneAllTurns = Math.pow(hitAtLeastOneSingleTurn, attempts)
    const missBothAtLeastOnce = 1 - Math.pow(1 - missBothSingleTurn, attempts)

    const secondaryHitBothAtLeastOnce = 1 - Math.pow(1 - secondaryHitBothSingleTurn, attempts)
    const secondaryHitAtLeastOneAtLeastOnce = 1 - Math.pow(1 - secondaryHitAtLeastOneSingleTurn, attempts)

    return {
      hitBoth: hitBothAllTurns,
      hitAtLeastOne: hitAtLeastOneAllTurns,
      missBoth: missBothAtLeastOnce,
      secondaryHitBoth: secondaryHitBothAtLeastOnce,
      secondaryHitAtLeastOne: secondaryHitAtLeastOneAtLeastOnce
    }
  }

  calculateMultiHitProbabilities(move: Move, attacker: Pokemon, field: Field, conditions: AccuracyConditions = NEUTRAL_ACCURACY_CONDITIONS): MultiHitProbability[] {
    if (!move.multiaccuracy) {
      return []
    }

    const hitCounts = move.possibleHits.map(hits => Number(hits))

    const singleAccuracyCheck = attacker.hasItem("Loaded Dice") || attacker.ability.name === "Skill Link"
    const firstHitAccuracy = this.effectiveAccuracy(move, attacker, field, conditions)
    const nextHitsAccuracy = singleAccuracyCheck ? 1 : firstHitAccuracy

    const minHits = hitCounts[0]
    const maxHits = hitCounts[hitCounts.length - 1]
    const middleHits = hitCounts[Math.floor((hitCounts.length - 1) / 2)]

    const distinctHits = [...new Set([minHits, middleHits, maxHits])]

    const probabilities = distinctHits.map(hits => ({
      hits,
      chance: firstHitAccuracy * Math.pow(nextHitsAccuracy, hits - 1) * this.rolledHitsChance(attacker, hits, maxHits)
    }))

    return probabilities.every(({ chance }) => chance >= 1) ? [] : probabilities
  }

  private rolledHitsChance(attacker: Pokemon, hits: number, maxHits: number): number {
    if (!attacker.hasItem("Loaded Dice") || maxHits !== LOADED_DICE_MAX_HITS || hits <= LOADED_DICE_MIN_HITS) return 1

    return (LOADED_DICE_MAX_HITS - hits + 1) / (LOADED_DICE_MAX_HITS - LOADED_DICE_MIN_HITS + 1)
  }

  effectiveAccuracy(move: Move, attacker: Pokemon, field: Field, conditions: AccuracyConditions = NEUTRAL_ACCURACY_CONDITIONS): number {
    if (this.alwaysHits(move, attacker, field)) return 1
    if (ONE_HIT_KO_MOVES.includes(move.name)) return this.oneHitKoAccuracy(move, attacker)

    const { accuracyStage, evasionStage, ...modifiers } = this.applicableConditions(move, attacker, conditions)
    const modifiedAccuracy = this.modify(this.baseAccuracy(move, attacker, field), this.accuracyModifier(move, attacker, field, modifiers))
    const accuracy = this.applyStage(modifiedAccuracy, accuracyStage - evasionStage)

    return this.toProbability(accuracy)
  }

  private applicableConditions(move: Move, attacker: Pokemon, conditions: AccuracyConditions): AccuracyConditions {
    const ignoresTargetAbility = this.ignoresTargetAbility(move, attacker)
    const ignoresEvasion = EVASION_IGNORING_ABILITIES.includes(attacker.ability.name) || EVASION_IGNORING_MOVES.includes(move.name)
    const targetAbilities = ignoresTargetAbility ? { sandVeil: false, snowCloak: false, tangledFeet: false } : {}

    return { ...conditions, ...targetAbilities, evasionStage: ignoresEvasion ? 0 : conditions.evasionStage }
  }

  private ignoresTargetAbility(move: Move, attacker: Pokemon): boolean {
    if (attacker.ability.name === "Mycelium Might" && move.category === "Status") return true

    return ABILITY_IGNORING_ABILITIES.includes(attacker.ability.name) || ABILITY_IGNORING_MOVES.includes(move.name)
  }

  private alwaysHits(move: Move, attacker: Pokemon, field: Field): boolean {
    const weather = this.activeWeather(attacker, field)

    if (attacker.ability.name === "No Guard" || move.alwaysHits) return true
    if ((weather === "Rain" || weather === "Heavy Rain") && RAIN_ALWAYS_HIT_MOVES.includes(move.name)) return true
    if (weather === "Snow" && move.name === "Blizzard") return true

    return move.name === "Toxic" && (attacker.type1 === "Poison" || attacker.type2 === "Poison")
  }

  private activeWeather(attacker: Pokemon, field: Field): Weather {
    return attacker.strongWeather ?? field.weather
  }

  private oneHitKoAccuracy(move: Move, attacker: Pokemon): number {
    return move.name === "Sheer Cold" && !attacker.hasType("Ice") ? 0.2 : 0.3
  }

  private baseAccuracy(move: Move, attacker: Pokemon, field: Field): number {
    const weather = this.activeWeather(attacker, field)

    return (weather === "Sun" || weather === "Harsh Sunshine") && SUN_LOW_ACCURACY_MOVES.includes(move.name) ? 50 : move.accuracy
  }

  private accuracyModifier(move: Move, attacker: Pokemon, field: Field, conditions: AccuracyModifiers): number {
    const weather = this.activeWeather(attacker, field)
    const ability = attacker.ability.name
    const modifiers: number[] = []

    if (field.isGravity) modifiers.push(6840)
    if (ability === "Compound Eyes") modifiers.push(5325)
    if (ability === "Victory Star") modifiers.push(4506)
    if (ability === "Hustle" && move.category === "Physical") modifiers.push(3277)
    if (conditions.sandVeil && weather === "Sand") modifiers.push(3277)
    if (conditions.snowCloak && weather === "Snow") modifiers.push(3277)
    if (conditions.tangledFeet) modifiers.push(2048)
    if (attacker.hasItem("Wide Lens")) modifiers.push(4505)
    if (attacker.hasItem("Zoom Lens") && conditions.targetAlreadyMoved) modifiers.push(4915)
    if (conditions.brightPowder) modifiers.push(3686)

    return modifiers.reduce((chained, modifier) => (chained * modifier + 2048) >> 12, 4096)
  }

  private modify(value: number, modifier: number): number {
    return Math.trunc((value * modifier + 2048 - 1) / 4096)
  }

  private applyStage(accuracy: number, stage: number): number {
    const clampedStage = Math.max(-6, Math.min(6, stage))

    if (clampedStage > 0) return Math.trunc((accuracy * (3 + clampedStage)) / 3)

    return Math.trunc((accuracy * 3) / (3 - clampedStage))
  }

  private toProbability(accuracy: number): number {
    return Math.min(Math.ceil(accuracy), 100) / 100
  }

  private createEmptySingleTargetProbabilities(): SingleTargetProbabilities {
    return {
      hitAllTurns: 0,
      hitAtLeastOne: 0,
      missAllTurns: 0,
      missAtLeastOne: 0,
      secondaryAllTurns: 0,
      secondaryAtLeastOne: 0
    }
  }

  private createEmptySpreadTargetProbabilities(): SpreadTargetProbabilities {
    return {
      hitBoth: 0,
      hitAtLeastOne: 0,
      missBoth: 0,
      secondaryHitBoth: 0,
      secondaryHitAtLeastOne: 0
    }
  }
}
