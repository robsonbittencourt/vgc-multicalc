import type { PokemonState } from "./calc-store"

export type BoxState = {
  number: number
  name: string
}

export type CustomSet = {
  id: string
  setName: string
  basePokemonName: string
  createdAt: number
  boxPosition?: number
  state: PokemonState
}
