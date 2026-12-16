import { Ability } from "@multicalc/model/ability"
import { Move } from "@multicalc/model/move"
import { MoveSet } from "@multicalc/model/moveset"
import { Pokemon } from "@multicalc/model/pokemon"
import { Status } from "@multicalc/model/status"
import { PokemonParameters } from "@multicalc/model/pokemon"
import { AbilityName, ItemName } from "@data/types"
import { fromExisting, fromScratch } from "./calc-pokemon-builder"

const SELECT_POKEMON_LABEL = "Select a Pokémon"

describe("CalcPokemonBuilder", () => {
  it("should create a CalcPokemon from an existing Pokemon", () => {
    const moveSet = new MoveSet(new Move("Thunderbolt"), new Move("Quick Attack"), new Move("Iron Tail"), new Move("Electro Ball"))
    const ability = new Ability("Levitate", true)
    const options: PokemonParameters = {
      id: "test-id",
      moveSet: moveSet,
      teraType: "Electric",
      hpPercentage: 50,
      commanderActive: true,
      nature: "Timid",
      item: "Choice Scarf",
      ability: ability,
      teraTypeActive: true,
      sps: { hp: 32, atk: 0, def: 0, spa: 32, spd: 1, spe: 0 },
      ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
      boosts: { atk: 1, def: 1, spa: 1, spd: 1, spe: 1 },
      status: Status.PARALYSIS
    }
    const pokemon = new Pokemon("Pikachu", options)

    const calcPokemon = fromExisting(pokemon)

    expect(calcPokemon.name).toBe("Pikachu")
    expect(calcPokemon.ability).toBe("Levitate" as AbilityName)
    expect(calcPokemon.item).toBe("Choice Scarf" as ItemName)
    expect(calcPokemon.nature).toBe("Timid")
    expect(calcPokemon.sps).toEqual({ hp: 32, atk: 0, def: 0, spa: 32, spd: 1, spe: 0 })
    expect(calcPokemon.ivs).toEqual({ hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 })
    expect(calcPokemon.boosts).toEqual({ hp: 0, atk: 1, def: 1, spa: 1, spd: 1, spe: 1 })
    expect(calcPokemon.status).toBe("par")
    expect(calcPokemon.originalCurrentHp).toBe(Math.round((calcPokemon.maxHp() * 50) / 100))
  })

  it("should create a CalcPokemon from scratch with default values", () => {
    const calcPokemon = fromScratch(SELECT_POKEMON_LABEL, {})

    expect(calcPokemon.name).toBe("Togepi")
    expect(calcPokemon.ability).toBe("Hustle" as AbilityName)
    expect(calcPokemon.item).toBeUndefined()
    expect(calcPokemon.nature).toBe("Hardy")
    expect(calcPokemon.sps).toEqual({ hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 })
    expect(calcPokemon.ivs).toEqual({ hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 })
    expect(calcPokemon.boosts).toEqual({ hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 })
    expect(calcPokemon.status).toBe("")
    expect(calcPokemon.originalCurrentHp).toBe(calcPokemon.maxHp())
  })

  it("should create a CalcPokemon from scratch with provided values", () => {
    const ability = new Ability("Levitate", true)
    const options: PokemonParameters = {
      nature: "Timid",
      item: "Choice Scarf",
      ability: ability,
      teraType: "Electric",
      teraTypeActive: true,
      sps: { hp: 32, atk: 0, def: 0, spa: 32, spd: 1, spe: 0 },
      ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
      boosts: { atk: 1, def: 1, spa: 1, spd: 1, spe: 1 },
      status: Status.PARALYSIS,
      hpPercentage: 50
    }
    const calcPokemon = fromScratch("Pikachu", options)

    expect(calcPokemon.name).toBe("Pikachu")
    expect(calcPokemon.ability).toBe("Levitate" as AbilityName)
    expect(calcPokemon.item).toBe("Choice Scarf" as ItemName)
    expect(calcPokemon.nature).toBe("Timid")
    expect(calcPokemon.sps).toEqual({ hp: 32, atk: 0, def: 0, spa: 32, spd: 1, spe: 0 })
    expect(calcPokemon.ivs).toEqual({ hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 })
    expect(calcPokemon.boosts).toEqual({ hp: 0, atk: 1, def: 1, spa: 1, spd: 1, spe: 1 })
    expect(calcPokemon.status).toBe("par")
    expect(calcPokemon.originalCurrentHp).toBe(Math.round((calcPokemon.maxHp() * 50) / 100))
  })

  it("should use species types when no override is provided", () => {
    const calcPokemon = fromScratch("Charizard", {})

    expect(calcPokemon.types).toEqual(["Fire", "Flying"])
  })

  it("should apply a single type override", () => {
    const calcPokemon = fromScratch("Charizard", { overrideTypes: ["Water"] })

    expect(calcPokemon.types).toEqual(["Water"])
  })

  it("should apply a dual type override", () => {
    const calcPokemon = fromScratch("Pikachu", { overrideTypes: ["Ghost", "Steel"] })

    expect(calcPokemon.types).toEqual(["Ghost", "Steel"])
  })

  it("should not leak a type override to other instances of the same species", () => {
    fromScratch("Charizard", { overrideTypes: ["Water"] })

    const calcPokemon = fromScratch("Charizard", {})

    expect(calcPokemon.types).toEqual(["Fire", "Flying"])
  })

  it("should apply the added type", () => {
    const calcPokemon = fromScratch("Garchomp", { addedType: "Ghost" })

    expect(calcPokemon.effectiveTypes()).toEqual(["Dragon", "Ground", "Ghost"])
  })

  it("should carry the added type of an existing Pokemon", () => {
    const pokemon = new Pokemon("Garchomp", { addedType: "Grass" })

    expect(fromExisting(pokemon).addedType).toBe("Grass")
  })

  it("should start the toxic counter at one for a badly poisoned Pokemon", () => {
    const calcPokemon = fromScratch("Blissey", { status: Status.BADLY_POISON })

    expect(calcPokemon.status).toBe("tox")
    expect(calcPokemon.toxicCounter).toBe(1)
  })

  it("should leave the toxic counter at zero for a regular poison", () => {
    const calcPokemon = fromScratch("Blissey", { status: Status.POISON })

    expect(calcPokemon.status).toBe("psn")
    expect(calcPokemon.toxicCounter).toBe(0)
  })

  it("should use the informed toxic counter for a badly poisoned Pokemon", () => {
    const calcPokemon = fromScratch("Blissey", { status: Status.BADLY_POISON, toxicCounter: 7 })

    expect(calcPokemon.toxicCounter).toBe(7)
  })

  it("should ignore the toxic counter when the status is not badly poison", () => {
    const calcPokemon = fromScratch("Blissey", { status: Status.POISON, toxicCounter: 7 })

    expect(calcPokemon.toxicCounter).toBe(0)
  })

  it("should turn Stamina on by default", () => {
    const calcPokemon = fromScratch("Archaludon", { ability: new Ability("Stamina") })

    expect(calcPokemon.abilityOn).toBe(true)
  })

  it("should turn Stamina on when the Pokemon has it without an explicit ability", () => {
    const calcPokemon = fromScratch("Archaludon", {})

    expect(calcPokemon.ability).toBe("Stamina" as AbilityName)
    expect(calcPokemon.abilityOn).toBe(true)
  })

  it("should turn Stamina off when it is turned off", () => {
    const calcPokemon = fromScratch("Archaludon", { ability: new Ability("Stamina", true), staminaOff: true })

    expect(calcPokemon.abilityOn).toBe(false)
  })

  it("should keep Stamina turned off from an existing Pokemon", () => {
    const pokemon = new Pokemon("Archaludon", { ability: new Ability("Stamina"), staminaOff: true })

    expect(fromExisting(pokemon).abilityOn).toBe(false)
  })

  it("should not let Stamina turned off change other abilities", () => {
    const calcPokemon = fromScratch("Incineroar", { ability: new Ability("Intimidate", true), staminaOff: true })

    expect(calcPokemon.abilityOn).toBe(true)
  })

  it("should not have the Fire Boost by default", () => {
    expect(fromScratch("Houndoom-Mega", {}).fireBoost).toBe(false)
  })

  it("should keep the Fire Boost from an existing Pokemon", () => {
    const pokemon = new Pokemon("Houndoom-Mega", { baseFormAbility: "Flash Fire", fireBoost: true })

    expect(fromExisting(pokemon).fireBoost).toBe(true)
  })

  it("should not have the Commander active by default", () => {
    expect(fromScratch("Dondozo", {}).commanderActive).toBe(false)
  })

  it("should keep the Commander from an existing Pokemon", () => {
    const pokemon = new Pokemon("Dondozo", { commanderActive: true })

    expect(fromExisting(pokemon).commanderActive).toBe(true)
  })

  it("should not have the item turned on by default", () => {
    expect(fromScratch("Sneasler", { item: "Focus Sash" }).itemOn).toBe(false)
  })

  it("should keep the item turned on from an existing Pokemon", () => {
    const pokemon = new Pokemon("Sneasler", { item: "Focus Sash", itemOn: true })

    expect(fromExisting(pokemon).itemOn).toBe(true)
  })
})
