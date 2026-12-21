import { chargesBeforeHit } from "@calc/engine/charge-turn"
import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"
import { MetronomeUses } from "@data/types"
import { MAX_CONSECUTIVE_USES } from "@calc/engine/metronome-description"

const METRONOME_MODIFIERS = [4096, 4915, 5734, 6553, 7372, 8192]

export function metronomeConsecutiveUses(attacker: Pokemon, move: Move, field: Field): number {
  const previousUses = move.timesUsedWithMetronome ?? 0

  if (move.named("Sky Drop")) return previousUses * 2 + 1

  return previousUses + (chargesBeforeHit(attacker, move, field) ? 1 : 0)
}

export function metronomeModifier(consecutiveUses: number): number {
  return METRONOME_MODIFIERS[Math.min(consecutiveUses, MAX_CONSECUTIVE_USES)]
}

export function countMetronomeUse(uses: MetronomeUses | undefined, consecutiveUses: number): MetronomeUses {
  return uses ? { first: Math.min(uses.first, consecutiveUses), last: Math.max(uses.last, consecutiveUses) } : { first: consecutiveUses, last: consecutiveUses }
}
