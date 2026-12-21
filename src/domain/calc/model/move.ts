import { mergeDeep } from "@calc/engine/data-util"
import { getMoveData } from "@data/move-data"
import { AbilityName, ItemName, MoveCategory, MoveData, MoveFlags, MoveTarget, PokemonName, SelfOrSecondaryEffect, StateMove, StatIDExceptHP, TypeName } from "@data/types"

type MoveOptions = Partial<StateMove> & {
  ability?: AbilityName
  item?: ItemName
  pokemonName?: PokemonName
  isParentalBondChild?: boolean
  damageTaken?: number[]
}

export type SelfStatChange = { stat: "atk" | "spa"; stages: number; fromSecondary: boolean; bothAttackingStats?: boolean }

const CHARGE_TURN_RAISES = ["Electro Shot", "Meteor Beam"]

export class Move {
  name: string
  originalName: string
  readonly moveData: MoveData
  ability?: AbilityName
  item?: ItemName
  pokemonName?: PokemonName
  overrides?: Partial<MoveData>
  hits: number
  hitsTaken: number
  lastMoveFailed: boolean
  targetDamaged: boolean
  allyUsedRound: boolean
  targetAlreadyMoved: boolean
  damagedByTarget: boolean
  allyMovesLater: boolean
  allyPledge: string
  waitsForAllyPledge: boolean
  timesUsed: number
  timesUsedWithMetronome?: number
  bp: number
  type: TypeName
  category: MoveCategory
  flags: MoveFlags
  secondaries?: boolean
  target: MoveTarget
  recoil?: [number, number]
  drain?: [number, number]
  hasCrashDamage: boolean
  mindBlownRecoil: boolean
  struggleRecoil: boolean
  isCrit: boolean
  isStellarFirstUse: boolean
  priority: number
  selfStatChange?: SelfStatChange
  targetDefensiveDrop?: { stat: "def" | "spd"; stages: number }
  ignoreDefensive: boolean
  overrideDefensiveStat?: StatIDExceptHP
  breaksProtect: boolean
  isParentalBondChild: boolean
  damageTaken?: number[]

  constructor(name: string, options: MoveOptions = {}, resolvedMoveData?: MoveData) {
    const resolvedName = options.name || name
    this.originalName = resolvedName

    const data = resolvedMoveData || mergeDeep<MoveData>({ name: resolvedName }, getMoveData(resolvedName), options.overrides)

    this.moveData = data

    this.hits = resolveHits(data, options)
    this.hitsTaken = options.hitsTaken ?? 0
    this.lastMoveFailed = !!options.lastMoveFailed
    this.targetDamaged = !!options.targetDamaged
    this.allyUsedRound = !!options.allyUsedRound
    this.targetAlreadyMoved = !!options.targetAlreadyMoved
    this.damagedByTarget = !!options.damagedByTarget
    this.allyMovesLater = !!options.allyMovesLater
    this.allyPledge = options.allyPledge ?? ""
    this.waitsForAllyPledge = !!options.waitsForAllyPledge

    this.timesUsedWithMetronome = options.timesUsedWithMetronome

    this.name = data.name
    this.ability = options.ability
    this.item = options.item
    this.overrides = options.overrides
    this.pokemonName = options.pokemonName
    this.bp = data.basePower

    this.type = data.name === "Struggle" ? "???" : data.type
    this.category = data.category || "Status"

    this.selfStatChange = CHARGE_TURN_RAISES.includes(data.name) ? { stat: "spa", stages: 1, fromSecondary: false } : resolveSelfStatChange(data, this.category === "Special" ? "spa" : "atk")
    this.targetDefensiveDrop = resolveTargetDefensiveDrop(data)

    this.timesUsed = options.timesUsed || 1
    this.secondaries = data.secondaries
    this.target = data.target || "any"
    this.recoil = data.recoil
    this.drain = data.drain
    this.hasCrashDamage = !!data.hasCrashDamage
    this.mindBlownRecoil = !!data.mindBlownRecoil
    this.struggleRecoil = !!data.struggleRecoil
    this.isCrit = !!options.isCrit || !!data.willCrit
    this.isStellarFirstUse = !!options.isStellarFirstUse
    this.flags = { ...data.flags }
    this.priority = data.priority || 0
    this.ignoreDefensive = !!data.ignoreDefensive
    this.overrideDefensiveStat = data.overrideDefensiveStat
    this.breaksProtect = !!data.breaksProtect
    this.isParentalBondChild = !!options.isParentalBondChild
    this.damageTaken = options.damageTaken
  }

  named(...names: string[]): boolean {
    const name = this.name

    for (const candidate of names) {
      if (candidate === name) return true
    }

    return false
  }

  hasType(...types: (TypeName | undefined)[]): boolean {
    const type = this.type

    for (const candidate of types) {
      if (candidate === type) return true
    }

    return false
  }

  chargeTurnRaise(): SelfStatChange | undefined {
    return CHARGE_TURN_RAISES.includes(this.name) ? this.selfStatChange : undefined
  }

  changesStatsOverUses(): boolean {
    return this.selfStatChange !== undefined || this.targetDefensiveDrop !== undefined
  }

  hitsPhysical(): boolean {
    return this.overrideDefensiveStat === "def" || this.category === "Physical"
  }

  parentalBondChild(): Move {
    return Object.assign(this.clone(), this, { isParentalBondChild: true })
  }

  clone(): Move {
    return new Move(
      this.originalName,
      {
        ability: this.ability,
        item: this.item,
        pokemonName: this.pokemonName,
        isCrit: this.isCrit,
        isStellarFirstUse: this.isStellarFirstUse,
        hits: this.hits,
        hitsTaken: this.hitsTaken,
        lastMoveFailed: this.lastMoveFailed,
        targetDamaged: this.targetDamaged,
        allyUsedRound: this.allyUsedRound,
        targetAlreadyMoved: this.targetAlreadyMoved,
        damagedByTarget: this.damagedByTarget,
        allyMovesLater: this.allyMovesLater,
        allyPledge: this.allyPledge,
        waitsForAllyPledge: this.waitsForAllyPledge,
        timesUsed: this.timesUsed,
        timesUsedWithMetronome: this.timesUsedWithMetronome,
        isParentalBondChild: this.isParentalBondChild,
        damageTaken: this.damageTaken,
        overrides: this.overrides
      },
      { ...this.moveData, basePower: this.bp }
    )
  }
}

function resolveHits(data: MoveData, options: MoveOptions): number {
  if (!data.multihit) return 1

  if (data.multiaccuracy && typeof data.multihit === "number") return options.hits || data.multihit

  if (typeof data.multihit === "number") return data.multihit

  if (options.hits) return options.hits

  return options.ability === "Skill Link" ? data.multihit[1] : data.multihit[0] + 1
}

function resolveSelfStatChange(data: MoveData, stat: "atk" | "spa"): SelfStatChange | undefined {
  const sources: { effect?: SelfOrSecondaryEffect | null; fromSecondary: boolean }[] = [
    { effect: data.self, fromSecondary: false },
    { effect: data.selfBoost, fromSecondary: false },
    { effect: data.secondary?.chance === 100 ? data.secondary.self : undefined, fromSecondary: true }
  ]

  for (const { effect, fromSecondary } of sources) {
    const stages = effect?.chance === undefined ? effect?.boosts?.[stat] : undefined

    if (stages) return { stat, stages, fromSecondary }
  }

  return undefined
}

function resolveTargetDefensiveDrop(data: MoveData): { stat: "def" | "spd"; stages: number } | undefined {
  const secondary = data.secondary

  if (!secondary || secondary.chance !== 100 || !secondary.boosts) return undefined

  for (const stat of ["def", "spd"] as const) {
    const stages = secondary.boosts[stat]

    if (stages !== undefined && stages < 0) {
      return { stat, stages: Math.abs(stages) }
    }
  }

  return undefined
}
