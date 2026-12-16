import { getHazards } from "@calc/engine/end-of-turn"
import { Field } from "@calc/model/field"
import { Pokemon } from "@calc/model/pokemon"
import { RawDesc } from "@data/types"

export function endureCap(defender: Pokemon, hp: number): number | undefined {
  if (hp <= 1) return undefined

  return itemEndures(defender, hp) || abilityEndures(defender, hp) ? hp - 1 : undefined
}

function itemEndures(defender: Pokemon, hp: number): boolean {
  if (!defender.itemOn) return false

  return defender.hasItem("Focus Band") || (defender.hasItem("Focus Sash") && hp === defender.maxHp())
}

function abilityEndures(defender: Pokemon, hp: number): boolean {
  return defender.abilityOn && defender.hasAbility("Sturdy") && hp === defender.maxHp()
}

export function capFirstRow(rows: number[][], cap: number | undefined): number[][] {
  if (cap === undefined) return rows

  return [capRow(rows[0], cap), ...rows.slice(1)]
}

export function capRow(row: number[], cap: number | undefined): number[] {
  if (cap === undefined) return row

  return row.map(damage => Math.min(damage, cap))
}

export function describeEndure(defender: Pokemon, field: Field, description: RawDesc): void {
  const hp = defender.currentHp() - getHazards(defender, field.defenderSide).damage

  if (hp <= 1) return

  if (itemEndures(defender, hp)) {
    description.defenderItem = defender.item
  }

  if (abilityEndures(defender, hp)) {
    description.defenderAbility = defender.ability
  }
}
