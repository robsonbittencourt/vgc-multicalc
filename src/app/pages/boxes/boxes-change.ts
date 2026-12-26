import { PokemonState, TeamState } from "@store/calc-store"
import { BoxState, CustomSet } from "@store/custom-set"

export type BoxesSnapshot = {
  teamsState: TeamState[]
  customSetsState: CustomSet[]
  boxesState: BoxState[]
  activeBox: number
  selectedSetId: string | null
}

export type BoxesChange =
  | { kind: "boxDeleted" | "boxCreated" | "boxRenamed"; id: string; box: BoxState }
  | { kind: "teamDeleted" | "teamCreated" | "teamRenamed" | "teamReordered"; id: string; team: string }
  | { kind: "teamsReordered" | "boxesReordered"; id: string }
  | { kind: "memberAdded" | "memberRemoved"; id: string; pokemon: string; team: string }
  | { kind: "setAdded" | "setReleased" | "setMoved"; id: string; pokemon: string }
  | { kind: "pokemonEdited"; id: string; pokemon: string }

export function findChange(before: BoxesSnapshot, after: BoxesSnapshot): BoxesChange | undefined {
  return findStorageChange(before, after) ?? findTeamChange(before.teamsState, after.teamsState) ?? findSetChange(before.customSetsState, after.customSetsState) ?? findRenamedBox(before.boxesState, after.boxesState)
}

function findStorageChange(before: BoxesSnapshot, after: BoxesSnapshot): BoxesChange | undefined {
  const [deletedBox] = missingFrom(before.boxesState, after.boxesState, box => box.number)

  if (deletedBox) return { kind: "boxDeleted", id: String(deletedBox.number), box: deletedBox }

  const [addedSet] = missingFrom(after.customSetsState, before.customSetsState, set => set.id)

  if (addedSet) return { kind: "setAdded", id: addedSet.id, pokemon: addedSet.state.name }

  const [releasedSet] = missingFrom(before.customSetsState, after.customSetsState, set => set.id)

  if (releasedSet) return { kind: "setReleased", id: releasedSet.id, pokemon: releasedSet.state.name }

  const [createdBox] = missingFrom(after.boxesState, before.boxesState, box => box.number)

  if (createdBox) return { kind: "boxCreated", id: String(createdBox.number), box: createdBox }

  return before.boxesState.some((box, index) => box.number !== after.boxesState[index].number) ? { kind: "boxesReordered", id: "boxes" } : undefined
}

function findTeamChange(before: TeamState[], after: TeamState[]): BoxesChange | undefined {
  if (before === after) return undefined

  const [deletedTeam] = missingFrom(before, after, team => team.id)

  if (deletedTeam) return { kind: "teamDeleted", id: deletedTeam.id, team: deletedTeam.name }

  const [createdTeam] = missingFrom(after, before, team => team.id)

  if (createdTeam) return { kind: "teamCreated", id: createdTeam.id, team: createdTeam.name }
  if (before.some((team, index) => team.id !== after[index].id)) return { kind: "teamsReordered", id: "teams" }

  for (const [index, team] of after.entries()) {
    const change = findMemberChange(before[index], team)

    if (change) return change
  }

  return undefined
}

function findMemberChange(before: TeamState, after: TeamState): BoxesChange | undefined {
  if (before === after) return undefined

  const previous = before.teamMembers.map(member => member.pokemon)
  const current = after.teamMembers.map(member => member.pokemon)
  const team = after.name
  const [added] = missingFrom(current, previous, pokemon => pokemon.id)

  if (added) return { kind: "memberAdded", id: added.id, pokemon: added.name, team }

  const [removed] = missingFrom(previous, current, pokemon => pokemon.id)

  if (removed) return { kind: "memberRemoved", id: removed.id, pokemon: removed.name, team }
  if (before.name !== after.name) return { kind: "teamRenamed", id: after.id, team }
  if (previous.some((pokemon, index) => pokemon.id !== current[index].id)) return { kind: "teamReordered", id: after.id, team }

  for (const [index, pokemon] of current.entries()) {
    const fields = changedFields(previous[index], pokemon)

    if (fields) return { kind: "pokemonEdited", id: pokemon.id + fields, pokemon: pokemon.name }
  }

  return undefined
}

function findSetChange(before: CustomSet[], after: CustomSet[]): BoxesChange | undefined {
  if (before === after) return undefined

  const previousSets = new Map(before.map(set => [set.id, set]))

  for (const set of after) {
    const previous = previousSets.get(set.id)!
    const fields = changedFields(previous.state, set.state)

    if (fields || previous.setName !== set.setName) return { kind: "pokemonEdited", id: set.id + fields, pokemon: set.state.name }

    if (previous.boxPosition !== undefined && previous.boxPosition !== set.boxPosition) return { kind: "setMoved", id: set.id, pokemon: set.state.name }
  }

  return undefined
}

function findRenamedBox(before: BoxState[], after: BoxState[]): BoxesChange | undefined {
  const box = after.find((box, index) => box.name !== before[index].name)

  return box && { kind: "boxRenamed", id: String(box.number), box }
}

function changedFields(before: PokemonState, after: PokemonState): string {
  if (before === after) return ""

  const fields = [...new Set([...Object.keys(before), ...Object.keys(after)])] as (keyof PokemonState)[]

  return fields.filter(field => field !== "id" && JSON.stringify(before[field]) !== JSON.stringify(after[field])).join()
}

function missingFrom<T>(items: readonly T[], others: readonly T[], key: (item: T) => unknown): T[] {
  if (items === others) return []

  const keys = new Set(others.map(key))

  return items.filter(item => !keys.has(key(item)))
}
