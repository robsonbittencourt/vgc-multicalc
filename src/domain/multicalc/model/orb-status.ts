import { TypeName } from "@data/types"
import { Pokemon } from "@multicalc/model/pokemon"
import { Status } from "@multicalc/model/status"

type StatusOrb = { status: Status; immuneTypes: TypeName[]; immuneAbilities: string[] }

const STATUS_ORBS: Record<string, StatusOrb> = {
  "Toxic Orb": { status: Status.BADLY_POISON, immuneTypes: ["Poison", "Steel"], immuneAbilities: ["Immunity", "Pastel Veil", "Purifying Salt", "Comatose"] },
  "Flame Orb": { status: Status.BURN, immuneTypes: ["Fire"], immuneAbilities: ["Water Veil", "Water Bubble", "Thermal Exchange", "Purifying Salt", "Comatose"] }
}

const FIRST_TOXIC_TURN = 1

export function withOrbStatus(pokemon: Pokemon): Pokemon {
  const status = statusAfterItemChange(pokemon, pokemon.item)

  if (status === pokemon.status) return pokemon

  return pokemon.clone({ id: pokemon.id, status, toxicCounter: FIRST_TOXIC_TURN })
}

export function statusAfterItemChange(pokemon: Pokemon, previousItem: string): Status {
  const cameFromPreviousOrb = pokemon.status === STATUS_ORBS[previousItem]?.status

  if (pokemon.status !== Status.HEALTHY && !cameFromPreviousOrb) return pokemon.status

  return inflictedStatus(pokemon)
}

function inflictedStatus(pokemon: Pokemon): Status {
  const orb = STATUS_ORBS[pokemon.item]

  if (!orb) return Status.HEALTHY

  const isImmune = orb.immuneTypes.some(type => type === pokemon.type1 || type === pokemon.type2) || orb.immuneAbilities.some(ability => pokemon.hasAbility(ability))

  return isImmune ? Status.HEALTHY : orb.status
}
