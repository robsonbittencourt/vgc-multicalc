import { Ability } from "@multicalc/model/ability"
import { MoveSet } from "@multicalc/model/moveset"
import { Status } from "@multicalc/model/status"
import { Stats } from "@multicalc/types"
import { StatIDExceptHP, TypeName } from "@data/types"

export type OverrideTypes = [TypeName] | [TypeName, TypeName]

export type Jumps = [number, number, number, number | null]

export type PokemonParameters = {
  id?: string
  name?: string
  ability?: Ability
  nature?: string
  item?: string
  itemOn?: boolean
  teraType?: string
  teraTypeActive?: boolean
  sps?: Partial<Stats>
  moveSet?: MoveSet
  boosts?: Partial<Stats>
  bonusBoosts?: Partial<Stats>
  seedBoostedStat?: StatIDExceptHP
  abilityBoosts?: Partial<Stats>
  accuracyStage?: number
  status?: Status
  toxicCounter?: number
  ivs?: Partial<Stats>
  hpPercentage?: number
  commanderActive?: boolean
  battleBondActive?: boolean
  staminaOff?: boolean
  fireBoost?: boolean
  isAttacker?: boolean
  higherStat?: StatIDExceptHP
  overrideTypes?: OverrideTypes
  baseFormAbility?: string
  addedType?: TypeName
  typeAddingMove?: string
  addedTypeOn?: boolean
}
