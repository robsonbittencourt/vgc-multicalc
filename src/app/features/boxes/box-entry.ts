import { getPokemonData } from "@data/pokemon-data"
import { NameKind } from "@data/i18n/localized-names"
import { PokemonState } from "@store/calc-store"
import { CustomSet } from "@store/custom-set"

export type FilterKind = "Pokémon" | "Type" | "Move" | "Ability" | "Item"

export type BoxFilter = { kind: FilterKind; value: string }

export type BoxEntry = {
  id: string
  name: string
  setName?: string
  item?: string
  values: Record<FilterKind, readonly string[]>
}

export const FILTER_KINDS: FilterKind[] = ["Pokémon", "Type", "Move", "Ability", "Item"]

export const FILTER_NAME_KIND: Record<FilterKind, NameKind> = { Pokémon: "pokemon", Type: "types", Move: "moves", Ability: "abilities", Item: "items" }

const NO_ITEM = "(none)"

export function stateToEntry(state: PokemonState, id = state.id, setName?: string): BoxEntry {
  const item = state.item === NO_ITEM ? undefined : state.item

  return {
    id,
    name: state.name,
    setName,
    item,
    values: {
      Pokémon: [state.name],
      Type: getPokemonData(state.name)?.types ?? [],
      Move: state.moveSet.map(move => move.name).filter(Boolean),
      Ability: [state.ability],
      Item: item ? [item] : []
    }
  }
}

export function customSetToEntry(set: CustomSet): BoxEntry {
  return stateToEntry(set.state, set.id, set.setName)
}
