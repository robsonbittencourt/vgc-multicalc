import { effectiveWeather } from "@calc/engine/stats"
import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"

export function chargesBeforeHit(attacker: Pokemon, move: Move, field: Field): boolean {
  if (!move.flags.charge) return false

  const weather = effectiveWeather(attacker, field)

  if (move.named("Solar Beam", "Solar Blade")) return weather !== "Sun" && weather !== "Harsh Sunshine"
  if (move.named("Electro Shot")) return weather !== "Rain" && weather !== "Heavy Rain"

  return true
}
