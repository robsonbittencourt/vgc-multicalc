import { calculateDamage } from "./engine/calculate"
import { calculateMultiDamage } from "./engine/multi-target"
import { ownBasePower } from "./engine/own-base-power"
import { Field } from "./model/field"
import { Move } from "./model/move"
import { MultiResult } from "./model/multi-result"
import { Pokemon } from "./model/pokemon"
import { Result } from "./model/result"

export { Field, Side } from "./model/field"
export { Move } from "./model/move"
export { Pokemon } from "./model/pokemon"
export { MultiResult } from "./model/multi-result"
export { Result } from "./model/result"
export { readsTargetAtk, readsTargetHp, weakensOnlyFirstHit } from "./engine/target-hp"
export { attackersJoiner, koAfterSeparator } from "./engine/description-language"
export { retaliates } from "./engine/retaliation"

export function calculate(attacker: Pokemon, defender: Pokemon, move: Move, field: Field): Result {
  return calculateDamage(attacker, defender, move, field)
}

export function basePowerWithoutTarget(attacker: Pokemon, move: Move, field: Field): number | undefined {
  return ownBasePower(attacker, move, field)
}

export function calculateMulti(attacker1: Pokemon, attacker2: Pokemon, move1: Move, move2: Move, defender: Pokemon, field: Field): MultiResult {
  return calculateMultiDamage(attacker1, attacker2, move1, move2, defender, field)
}
