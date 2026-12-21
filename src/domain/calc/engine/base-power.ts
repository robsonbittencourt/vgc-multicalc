import { getFlingPower } from "@calc/model/items"
import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"
import { countBoosts, effectiveWeather, getWeight, isGrounded, isQPActive } from "@calc/engine/stats"
import { RawDesc } from "@data/types"

export interface OwnBasePowerContext {
  attacker: Pokemon
  move: Move
  field: Field
  description: RawDesc
  hit: number
}

export interface BasePowerContext extends OwnBasePowerContext {
  defender: Pokemon
}

type OwnBasePowerStrategy = (ctx: OwnBasePowerContext) => number

type BasePowerStrategy = (ctx: BasePowerContext) => number

function describedBp(description: RawDesc, basePower: number): number {
  description.moveBP = basePower

  return basePower
}

const weightBasedBp: BasePowerStrategy = ({ defender, description }) => describedBp(description, weightToBasePower(getWeight(defender, description, "defender")))

const weightRatioBp: BasePowerStrategy = ({ attacker, defender, description }) => describedBp(description, weightRatioToBasePower(getWeight(attacker, description, "attacker") / getWeight(defender, description, "defender")))

const statusDoublesBp: BasePowerStrategy = ({ move, defender, description }) => describedBp(description, move.bp * (defender.status ? 2 : 1))

const boostScaledBp: OwnBasePowerStrategy = ({ attacker, description }) => describedBp(description, 20 + 20 * countBoosts(attacker.boosts))

const currentHpBp: OwnBasePowerStrategy = ({ attacker, description }) => describedBp(description, currentHpBasePower(attacker))

const lastMoveFailedBp: OwnBasePowerStrategy = ({ move, description }) => (move.lastMoveFailed ? describedBp(description, move.bp * 2) : move.bp)

const targetNotMovedBp: OwnBasePowerStrategy = ({ move, description }) => (move.targetAlreadyMoved ? move.bp : describedBp(description, move.bp * 2))

const damagedByTargetBp: OwnBasePowerStrategy = ({ move, description }) => (move.damagedByTarget ? describedBp(description, move.bp * 2) : move.bp)

const pledgeBp: OwnBasePowerStrategy = ({ move, description }) => (move.allyPledge ? describedBp(description, 150) : move.bp)

const lowHpBp: OwnBasePowerStrategy = ({ attacker, description }) => describedBp(description, lowHpBasePower(attacker))

const OWN_BASE_POWER_STRATEGIES = new Map<string, OwnBasePowerStrategy>([
  ["Payback", ({ move, description }) => describedBp(description, move.bp * (move.targetAlreadyMoved ? 2 : 1))],
  ["Stored Power", boostScaledBp],
  ["Power Trip", boostScaledBp],
  [
    "Acrobatics",
    ({ move, attacker, field, description }) =>
      describedBp(
        description,
        move.bp * (attacker.hasItem("Flying Gem") || (!attacker.item && !attacker.disabledItem) || (attacker.hasAbility("Unburden") && attacker.abilityOn) || (isQPActive(attacker, field) && attacker.hasItem("Booster Energy")) ? 2 : 1)
      )
  ],
  ["Assurance", ({ move, description }) => (move.targetDamaged ? describedBp(description, move.bp * 2) : move.bp * (move.isParentalBondChild ? 2 : 1))],
  ["Round", ({ move, description }) => (move.allyUsedRound ? describedBp(description, move.bp * 2) : move.bp)],
  ["Avalanche", damagedByTargetBp],
  ["Revenge", damagedByTargetBp],
  ["Bolt Beak", targetNotMovedBp],
  ["Fishious Rend", targetNotMovedBp],
  ["Fire Pledge", pledgeBp],
  ["Water Pledge", pledgeBp],
  ["Grass Pledge", pledgeBp],
  ["Water Shuriken", ({ attacker, description }) => describedBp(description, attacker.named("Greninja-Ash") && attacker.hasAbility("Battle Bond") ? 20 : 15)],
  ["Last Respects", ({ move, attacker, description }) => describedBp(description, move.bp + 50 * (attacker.alliesFainted ?? 0))],
  ["Rage Fist", ({ move, description }) => describedBp(description, move.bp + 50 * move.hitsTaken)],
  ["Stomping Tantrum", lastMoveFailedBp],
  ["Temper Flare", lastMoveFailedBp],
  [
    "Weather Ball",
    ({ move, attacker, field, description }) => {
      const weather = effectiveWeather(attacker, field)
      const boosted = weather !== undefined && weather !== "Strong Winds"

      return describedBp(description, move.bp * (boosted ? 2 : 1))
    }
  ],
  ["Nature Power", ({ field, description }) => describedBp(description, field.hasTerrain("Misty") ? 95 : field.terrain ? 90 : 80)],
  ["Terrain Pulse", ({ move, attacker, field, description }) => describedBp(description, move.bp * (isGrounded(attacker, field) && field.terrain ? 2 : 1))],
  [
    "Fling",
    ({ attacker, description }) => {
      description.attackerItem = attacker.item

      return describedBp(description, getFlingPower(attacker.item))
    }
  ],
  ["Eruption", currentHpBp],
  ["Water Spout", currentHpBp],
  ["Dragon Energy", currentHpBp],
  [
    "Psyblade",
    ({ move, field, description }) => {
      const basePower = move.bp * (field.hasTerrain("Electric") ? 1.5 : 1)

      if (field.hasTerrain("Electric")) {
        description.moveBP = basePower
        description.terrain = field.terrain
      }

      return basePower
    }
  ],
  ["Tera Blast", ({ attacker, description }) => describedBp(description, attacker.teraType === "Stellar" ? 100 : 80)],
  ["Flail", lowHpBp],
  ["Reversal", lowHpBp],
  [
    "Triple Axel",
    ({ move, description, hit }) => {
      const basePower = hit * 20
      description.moveBP = move.hits === 2 ? 60 : move.hits === 3 ? 120 : 20

      return basePower
    }
  ],
  [
    "Triple Kick",
    ({ move, description, hit }) => {
      const basePower = hit * 10
      description.moveBP = move.hits === 2 ? 30 : move.hits === 3 ? 60 : 10

      return basePower
    }
  ]
])

const TARGET_BASE_POWER_STRATEGIES = new Map<string, BasePowerStrategy>([
  [
    "Electro Ball",
    ({ attacker, defender, description }) => {
      const ratio = Math.floor(attacker.stats.spe / defender.stats.spe)
      const basePower = ratio >= 4 ? 150 : ratio >= 3 ? 120 : ratio >= 2 ? 80 : ratio >= 1 ? 60 : 40

      return describedBp(description, basePower)
    }
  ],
  [
    "Gyro Ball",
    ({ attacker, defender, description }) => {
      const basePower = Math.min(150, Math.floor((25 * defender.stats.spe) / attacker.stats.spe) + 1)

      return describedBp(description, basePower)
    }
  ],
  ["Punishment", ({ defender, description }) => describedBp(description, Math.min(200, 60 + 20 * countBoosts(defender.boosts)))],
  ["Low Kick", weightBasedBp],
  ["Grass Knot", weightBasedBp],
  ["Hex", statusDoublesBp],
  ["Infernal Parade", statusDoublesBp],
  ["Heavy Slam", weightRatioBp],
  ["Heat Crash", weightRatioBp],
  ["Smelling Salts", ({ move, defender, description }) => describedBp(description, move.bp * (defender.hasStatus("par") ? 2 : 1))],
  ["Wake-Up Slap", ({ move, defender, description }) => describedBp(description, move.bp * (defender.hasStatus("slp") || defender.hasAbility("Comatose") ? 2 : 1))],
  ["Rising Voltage", ({ move, defender, field, description }) => describedBp(description, move.bp * (isGrounded(defender, field) && field.hasTerrain("Electric") ? 2 : 1))],
  ["Barb Barrage", ({ move, defender, description }) => describedBp(description, move.bp * (defender.hasStatus("psn", "tox") ? 2 : 1))],
  ["Hard Press", ({ defender, description }) => describedBp(description, remainingHpRatioBasePower(defender, 100))],
  ["Crush Grip", ({ defender, description }) => describedBp(description, remainingHpRatioBasePower(defender, 120))],
  ["Wring Out", ({ defender, description }) => describedBp(description, remainingHpRatioBasePower(defender, 120))]
])

export function getBasePower(ctx: BasePowerContext): number {
  const strategy = OWN_BASE_POWER_STRATEGIES.get(ctx.move.name) ?? TARGET_BASE_POWER_STRATEGIES.get(ctx.move.name)

  return strategy ? strategy(ctx) : ctx.move.bp
}

export function dependsOnTarget(move: Move): boolean {
  return TARGET_BASE_POWER_STRATEGIES.has(move.name)
}

export function getOwnBasePower(ctx: OwnBasePowerContext): number {
  const strategy = OWN_BASE_POWER_STRATEGIES.get(ctx.move.name)

  return strategy ? strategy(ctx) : ctx.move.bp
}

export function applyTeraBasePowerFloor(ctx: BasePowerContext, basePower: number): number {
  const { attacker, move, description, hit } = ctx
  const teraType = attacker.teraType

  if (!teraType || basePower >= 60) return basePower

  const teraStab = teraType === "Stellar" ? stellarStillBoosts(attacker, move, hit) : move.type === teraType && attacker.hasType(teraType)

  if (teraStab && !move.moveData.multihit && move.priority <= 0 && !hasVariableBasePower(move)) {
    description.moveBP = 60

    return 60
  }

  return basePower
}

function stellarStillBoosts(attacker: Pokemon, move: Move, hit: number): boolean {
  if (attacker.named("Terapagos-Stellar")) return true

  return move.isStellarFirstUse && hit === 1 && !move.isParentalBondChild
}

function hasVariableBasePower(move: Move): boolean {
  return (move.bp === 0 || move.bp === 150) && (OWN_BASE_POWER_STRATEGIES.has(move.name) || dependsOnTarget(move))
}

function remainingHpRatioBasePower(defender: Pokemon, maxBasePower: number): number {
  const hpRatio = 100 * Math.floor((defender.currentHp() * 4096) / defender.maxHp())

  return Math.floor(Math.floor((maxBasePower * hpRatio + 2048 - 1) / 4096) / 100) || 1
}

function weightToBasePower(weight: number): number {
  return weight >= 200 ? 120 : weight >= 100 ? 100 : weight >= 50 ? 80 : weight >= 25 ? 60 : weight >= 10 ? 40 : 20
}

function weightRatioToBasePower(ratio: number): number {
  return ratio >= 5 ? 120 : ratio >= 4 ? 100 : ratio >= 3 ? 80 : ratio >= 2 ? 60 : 40
}

function currentHpBasePower(attacker: Pokemon): number {
  return Math.max(1, Math.floor((150 * attacker.currentHp()) / attacker.maxHp()))
}

function lowHpBasePower(attacker: Pokemon): number {
  const ratio = Math.floor((48 * attacker.currentHp()) / attacker.maxHp())

  return ratio <= 1 ? 200 : ratio <= 4 ? 150 : ratio <= 9 ? 100 : ratio <= 16 ? 80 : ratio <= 32 ? 40 : 20
}
