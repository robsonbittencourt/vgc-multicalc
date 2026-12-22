import { MoveState, PokemonState, TargetState, TeamState } from "@store/calc-store"
import { Ability, Move, MovePosition, MoveSet, OverrideTypes, Pokemon, Status, Target, Team, TeamMember } from "@multicalc/model"
import { StatIDExceptHP } from "@data/types"
import { evsToSps, spsToEvs } from "@multicalc/utils"
import { AddedTypeOffer, AddedTypeOffers, appliedAddedType } from "@store/utils/added-types"

const MOVE_SLOTS = [0, 1, 2, 3]

type CachedPokemon = { addedTypeOffer?: AddedTypeOffer; pokemon: Pokemon }

const POKEMON_BY_STATE = new WeakMap<PokemonState, Map<boolean, CachedPokemon>>()

export function stateToPokemon(state: PokemonState, isAttacker = false, addedTypeOffer?: AddedTypeOffer): Pokemon {
  const byRole = POKEMON_BY_STATE.get(state) ?? new Map<boolean, CachedPokemon>()
  const cached = byRole.get(isAttacker)

  if (cached && cached.addedTypeOffer === addedTypeOffer) return cached.pokemon

  const pokemon = buildPokemon(state, isAttacker, addedTypeOffer)

  byRole.set(isAttacker, { addedTypeOffer, pokemon })
  POKEMON_BY_STATE.set(state, byRole)

  return pokemon
}

function buildPokemon(state: PokemonState, isAttacker: boolean, addedTypeOffer?: AddedTypeOffer): Pokemon {
  const [moveOne, moveTwo, moveThree, moveFour] = MOVE_SLOTS.map(slot => stateToMove(state.moveSet[slot]))
  const activeMovePosition = (state.activeMove + 1) as MovePosition

  return new Pokemon(state.name, {
    id: state.id,
    nature: state.nature,
    item: state.item,
    itemOn: state.itemOn,
    status: Status.byDescription(state.status),
    toxicCounter: state.toxicCounter,
    ability: new Ability(state.ability, state.automaticAbilityOn || state.abilityOn),
    commanderActive: state.commanderActive,
    battleBondActive: state.battleBondActive,
    staminaOff: state.staminaOff,
    fireBoost: state.fireBoost,
    teraType: state.teraType,
    teraTypeActive: state.teraTypeActive,
    moveSet: new MoveSet(moveOne, moveTwo, moveThree, moveFour, activeMovePosition),
    boosts: state.boosts,
    bonusBoosts: state.bonusBoosts,
    seedBoostedStat: state.seedBoostedStat as StatIDExceptHP | undefined,
    abilityBoosts: state.abilityBoosts,
    accuracyStage: state.accuracyStage,
    sps: evsToSps(state.evs),
    ivs: state.ivs,
    hpPercentage: state.hpPercentage,
    isAttacker: isAttacker,
    higherStat: state.higherStat as StatIDExceptHP,
    overrideTypes: state.overrideTypes as OverrideTypes | undefined,
    baseFormAbility: state.baseFormAbility,
    addedType: appliedAddedType(state, addedTypeOffer),
    typeAddingMove: state.typeAddingMove,
    addedTypeOn: state.addedTypeOn
  })
}

function stateToMove(move: MoveState | undefined): Move {
  if (!move) return new Move("")

  return new Move(move.name, {
    alliesFainted: move.alliesFainted,
    hits: move.hits,
    hitsTaken: move.hitsTaken,
    lastMoveFailed: move.lastMoveFailed,
    roundUsedBefore: move.roundUsedBefore,
    targetDamaged: move.targetDamaged,
    targetAlreadyMoved: move.targetAlreadyMoved,
    allyPledge: move.allyPledge,
    damagedByTarget: move.damagedByTarget,
    timesUsed: move.timesUsed,
    useInARow: move.useInARow
  })
}

export function pokemonToState(pokemon: Pokemon): PokemonState {
  return {
    id: pokemon.id,
    name: pokemon.name,
    nature: pokemon.nature,
    item: pokemon.item,
    itemOn: pokemon.itemOn,
    status: pokemon.status.description,
    toxicCounter: pokemon.toxicCounter,
    ability: pokemon.ability.name,
    abilityOn: pokemon.ability.on,
    staminaOff: pokemon.staminaOff,
    fireBoost: pokemon.fireBoost,
    commanderActive: pokemon.commanderActive,
    battleBondActive: pokemon.battleBondActive,
    teraType: pokemon.teraType,
    teraTypeActive: pokemon.teraTypeActive,
    activeMove: pokemon.moveSet.activeMovePosition - 1,
    moveSet: pokemon.moveSet.moves.map(moveToState),
    boosts: pokemon.boosts,
    bonusBoosts: pokemon.bonusBoosts,
    seedBoostedStat: pokemon.seedBoostedStat,
    abilityBoosts: pokemon.abilityBoosts,
    accuracyStage: pokemon.accuracyStage,
    evs: spsToEvs(pokemon.sps),
    ivs: { hp: pokemon.ivs.hp!, atk: pokemon.ivs.atk!, def: pokemon.ivs.def!, spa: pokemon.ivs.spa!, spd: pokemon.ivs.spd!, spe: pokemon.ivs.spe! },
    hpPercentage: pokemon.hpPercentage,
    automaticAbilityOn: false,
    higherStat: pokemon.higherStat,
    overrideTypes: pokemon.overrideTypes,
    baseFormAbility: pokemon.baseFormAbility,
    typeAddingMove: pokemon.typeAddingMove,
    addedTypeOn: pokemon.addedTypeOn
  }
}

function moveToState(move: Move): MoveState {
  return {
    name: move.name,
    alliesFainted: move.alliesFainted,
    hits: move.hits,
    hitsTaken: move.hitsTaken,
    lastMoveFailed: move.lastMoveFailed,
    roundUsedBefore: move.roundUsedBefore,
    targetDamaged: move.targetDamaged,
    targetAlreadyMoved: move.targetAlreadyMoved,
    allyPledge: move.allyPledge,
    damagedByTarget: move.damagedByTarget,
    timesUsed: move.timesUsed,
    useInARow: move.useInARow
  }
}

export function stateToTeam(state: TeamState, isAttacker: boolean, offers: AddedTypeOffers): Team {
  const teamMembers = state.teamMembers.map(t => new TeamMember(stateToPokemon(t.pokemon, isAttacker, offers.get(t.pokemon.id)), t.active))
  return new Team(state.id, state.active, state.name, teamMembers)
}

export function stateToTeams(state: TeamState[], isAttacker: boolean, offers: AddedTypeOffers): Team[] {
  return state.map(team => stateToTeam(team, isAttacker, offers))
}

export function teamToState(team: Team): TeamState {
  return {
    id: team.id,
    active: team.active,
    name: team.name,
    teamMembers: team.teamMembers.map(member => ({ active: member.active, pokemon: pokemonToState(member.pokemon) }))
  }
}

export function stateToTarget(state: TargetState, isAttacker: boolean, offers: AddedTypeOffers): Target {
  const secondPokemon = state.secondPokemon && stateToPokemon(state.secondPokemon, isAttacker, offers.get(state.secondPokemon.id))

  return new Target(stateToPokemon(state.pokemon, isAttacker, offers.get(state.pokemon.id)), secondPokemon)
}

export function stateToTargets(state: TargetState[], isAttacker: boolean, offers: AddedTypeOffers): Target[] {
  return state.map(target => stateToTarget(target, isAttacker, offers))
}

export function targetToState(target: Target): TargetState {
  const secondPokemon = target.secondPokemon && pokemonToState(target.secondPokemon)

  return {
    pokemon: pokemonToState(target.pokemon),
    secondPokemon: secondPokemon
  }
}
