import { effectiveWeather } from "@calc/engine/stats"
import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"
import { MetronomeUses } from "@data/types"
import { MAX_CONSECUTIVE_USES } from "@calc/engine/metronome-description"

const METRONOME_MODIFIERS = [4096, 4915, 5734, 6553, 7372, 8192]

const CHARGE_MOVES = ["Bounce", "Dig", "Dive", "Electro Shot", "Fly", "Meteor Beam", "Phantom Force", "Sky Attack", "Solar Beam", "Solar Blade"]

export function metronomeConsecutiveUses(attacker: Pokemon, move: Move, field: Field): number {
  return (move.timesUsedWithMetronome ?? 0) + (chargesBeforeHit(attacker, move, field) ? 1 : 0)
}

function chargesBeforeHit(attacker: Pokemon, move: Move, field: Field): boolean {
  if (!move.named(...CHARGE_MOVES)) return false

  const weather = effectiveWeather(attacker, field)

  if (move.named("Solar Beam", "Solar Blade")) return weather !== "Sun" && weather !== "Harsh Sunshine"
  if (move.named("Electro Shot")) return weather !== "Rain" && weather !== "Heavy Rain"

  return true
}

export function metronomeModifier(consecutiveUses: number): number {
  return METRONOME_MODIFIERS[Math.min(consecutiveUses, MAX_CONSECUTIVE_USES)]
}

export function countMetronomeUse(uses: MetronomeUses | undefined, consecutiveUses: number): MetronomeUses {
  return uses ? { first: Math.min(uses.first, consecutiveUses), last: Math.max(uses.last, consecutiveUses) } : { first: consecutiveUses, last: consecutiveUses }
}
