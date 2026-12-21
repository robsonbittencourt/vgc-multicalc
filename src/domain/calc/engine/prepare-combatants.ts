import { chargesBeforeHit } from "@calc/engine/charge-turn"
import { checkForecast, checkInfiltrator, checkIntimidate, checkItem, checkRawStatChanges, restoreWithWhiteHerb } from "@calc/engine/pre-damage-effects"
import { nextSelfBoost } from "@calc/engine/self-stat-change"
import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"
import { computeFinalStats } from "@calc/engine/stats"
import { ItemName } from "@data/types"

export interface Combatants {
  attacker: Pokemon
  defender: Pokemon
  move: Move
  field: Field
  chargeTurnItem?: ItemName
}

export function prepareCombatants(originalAttacker: Pokemon, originalDefender: Pokemon, originalMove: Move, originalField: Field): Combatants {
  const attacker = originalAttacker.clone()
  const defender = originalDefender.clone()
  const move = originalMove.clone()
  const field = originalField.clone()

  checkAirLock(attacker, field)
  checkAirLock(defender, field)

  checkForecast(attacker, field.weather)
  checkForecast(defender, field.weather)
  checkItem(attacker, field.isMagicRoom)
  checkItem(defender, field.isMagicRoom)
  checkRawStatChanges(attacker, field.attackerSide.isPowerTrick, field.isWonderRoom)
  checkRawStatChanges(defender, field.defenderSide.isPowerTrick, field.isWonderRoom)

  computeFinalStats(attacker, defender, field, "def", "spd", "spe")

  checkIntimidate(attacker, defender)
  checkIntimidate(defender, attacker)

  const chargeTurnRaise = move.chargeTurnRaise()

  if (chargeTurnRaise) {
    attacker.boosts.spa = nextSelfBoost(attacker, chargeTurnRaise, attacker.boosts.spa)
  }

  const chargeTurnItem = restoreOnChargeTurn(attacker, move, field)

  computeFinalStats(attacker, defender, field, "atk", "spa")

  checkInfiltrator(attacker, field.defenderSide)
  checkInfiltrator(defender, field.attackerSide)

  return { attacker, defender, move, field, chargeTurnItem }
}

function restoreOnChargeTurn(attacker: Pokemon, move: Move, field: Field): ItemName | undefined {
  const item = attacker.item

  if (!chargesBeforeHit(attacker, move, field) || !restoreWithWhiteHerb(attacker, field, field.attackerSide)) return undefined

  attacker.item = undefined

  return item
}

function checkAirLock(pokemon: Pokemon, field: Field): void {
  if (pokemon.hasAbility("Air Lock", "Cloud Nine")) {
    field.weather = undefined
  }
}
