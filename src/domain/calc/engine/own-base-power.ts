import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"
import { dependsOnTarget, getOwnBasePower } from "@calc/engine/base-power"
import { ownConditionalBpModifier } from "@calc/engine/modifiers"
import { RawDesc } from "@data/types"

export function ownBasePower(attacker: Pokemon, move: Move, field: Field): number | undefined {
  if (dependsOnTarget(move)) return move.bp || undefined

  const description: RawDesc = { attackerName: attacker.name, defenderName: "", moveName: move.name }
  const strategyBasePower = getOwnBasePower({ attacker, move, field, description, hit: 1 })
  const basePower = description.moveBP ?? strategyBasePower
  const modifier = ownConditionalBpModifier(attacker, move, field) ?? 4096

  return Math.round((basePower * modifier) / 4096) || undefined
}
