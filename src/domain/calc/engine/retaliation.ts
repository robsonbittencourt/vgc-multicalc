import { Move } from "@calc/model/move"

const RETALIATION_MULTIPLIERS = new Map<string, number>([
  ["Counter", 2],
  ["Mirror Coat", 2],
  ["Metal Burst", 1.5],
  ["Comeuppance", 1.5]
])

export function retaliates(moveName: string): boolean {
  return RETALIATION_MULTIPLIERS.has(moveName)
}

export function retaliatesTo(move: Move, incoming: Move): boolean {
  if (move.named("Counter")) return incoming.category === "Physical"
  if (move.named("Mirror Coat")) return incoming.category === "Special"

  return incoming.category !== "Status"
}

export function retaliationDamage(move: Move): number[] | undefined {
  const multiplier = RETALIATION_MULTIPLIERS.get(move.name)

  if (!multiplier || !move.damageTaken) return undefined

  return move.damageTaken.map(damage => Math.floor(damage * multiplier)).sort((a, b) => a - b)
}

export function lastHitTaken(rows: number[][], roll: number, hp: number, cap: number | undefined): number {
  let remaining = hp
  let last = 0

  rows.forEach((row, index) => {
    last = index === 0 && cap !== undefined ? Math.min(row[roll], cap) : row[roll]
    remaining -= last
  })

  return remaining > 0 ? last : 0
}
