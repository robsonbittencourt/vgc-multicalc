import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"
import { effectiveWeather, isGrounded } from "@calc/engine/stats"
import { getMoveEffectiveness } from "@calc/engine/type-effectiveness"
import { getType } from "@calc/engine/types"
import { MoveCategory, RawDesc, TypeName } from "@data/types"
import { retaliationDamage } from "@calc/engine/retaliation"

export interface CombatContext {
  attacker: Pokemon
  defender: Pokemon
  move: Move
  field: Field
  description: RawDesc
}

export type GuardResult = { type: "damage"; value: number | number[] } | { type: "immune" } | { type: "continue"; moveType?: string; moveCategory?: MoveCategory }

export function applyEarlyReturnGuards(ctx: CombatContext): GuardResult | null {
  const { attacker, defender, move, field, description } = ctx

  if (move.named("Photon Geyser", "Light That Burns the Sky") || (move.named("Tera Blast") && attacker.teraType) || (move.named("Tera Starstorm") && attacker.teraType && attacker.named("Terapagos-Stellar"))) {
    move.category = attacker.stats.atk > attacker.stats.spa ? "Physical" : "Special"
  }

  if (move.named("Nature Power")) {
    move.category = "Special"
  }

  if (move.waitsForAllyPledge) {
    return { type: "immune" }
  }

  if (move.category === "Status" && !move.named("Pain Split")) {
    return { type: "immune" }
  }

  if (move.flags?.punch && attacker.hasItem("Punching Glove")) {
    description.attackerItem = attacker.item
    move.flags.contact = 0
  }

  if (move.named("Shell Side Arm") && getShellSideArmCategory(attacker, defender, field.isWonderRoom) === "Physical") {
    move.category = "Physical"
    move.flags.contact = 1
  }

  const breaksProtect = move.breaksProtect || (attacker.hasAbility("Unseen Fist", "Piercing Drill") && !!move.flags?.contact)

  if (field.defenderSide.isProtected && !breaksProtect) {
    description.isProtected = true
    return { type: "immune" }
  }

  if (move.named("Pain Split")) {
    const average = Math.floor((attacker.currentHp() + defender.currentHp()) / 2)
    const damage = Math.max(0, defender.currentHp() - average)
    return { type: "damage", value: damage }
  }

  if (ignoresDefenderAbility(attacker, move) && isDefenderAbilityIgnored(defender) && !defender.hasItem("Ability Shield")) {
    if (attacker.hasAbility(...ABILITY_IGNORING_ABILITIES)) {
      description.attackerAbility = attacker.ability
    }

    defender.ability = undefined
  }

  return null
}

export function applyTypeGuards(ctx: CombatContext, typeEffectiveness: number): GuardResult | null {
  const { defender, move, field, description } = ctx

  if (typeEffectiveness === 0) {
    return { type: "immune" }
  }

  if ((move.named("Steel Roller") && !field.terrain) || (move.named("Poltergeist") && !defender.item)) {
    return { type: "immune" }
  }

  if ((field.hasWeather("Harsh Sunshine") && move.hasType("Water")) || (field.hasWeather("Heavy Rain") && move.hasType("Fire"))) {
    description.weather = field.weather
    return { type: "immune" }
  }

  if (abilityBlocksMove(defender, move, field, typeEffectiveness)) {
    description.defenderAbility = defender.ability
    return { type: "immune" }
  }

  if (move.priority > 0 && field.hasTerrain("Psychic") && isGrounded(defender, field)) {
    description.terrain = field.terrain
    return { type: "immune" }
  }

  return null
}

export function abilityBlocksMove(defender: Pokemon, move: Move, field: Field, typeEffectiveness: number): boolean {
  return !!(
    (defender.hasAbility("Wonder Guard") && typeEffectiveness <= 1) ||
    (move.hasType("Grass") && defender.hasAbility("Sap Sipper")) ||
    (move.hasType("Fire") && defender.hasAbility("Flash Fire", "Well-Baked Body")) ||
    (move.hasType("Water") && defender.hasAbility("Dry Skin", "Storm Drain", "Water Absorb")) ||
    (move.hasType("Electric") && defender.hasAbility("Lightning Rod", "Motor Drive", "Volt Absorb")) ||
    (move.hasType("Ground") && !move.named("Thousand Arrows") && !field.isGravity && !defender.hasItem("Iron Ball") && defender.hasAbility("Levitate", "Eelevate")) ||
    (move.flags.bullet && defender.hasAbility("Bulletproof")) ||
    (move.flags.sound && !move.named("Clangorous Soul") && defender.hasAbility("Soundproof")) ||
    (move.priority > 0 && defender.hasAbility("Queenly Majesty", "Dazzling", "Armor Tail")) ||
    (move.hasType("Ground") && defender.hasAbility("Earth Eater")) ||
    (move.flags.wind && defender.hasAbility("Wind Rider"))
  )
}

export function applyFixedDamageGuards(ctx: CombatContext): GuardResult | null {
  const { attacker, defender, move, description } = ctx

  const retaliation = retaliationDamage(move)

  if (retaliation) {
    return { type: "damage", value: retaliation }
  }

  const fixedDamage = getFixedDamage(attacker, move)

  if (fixedDamage) {
    if (attacker.hasAbility("Parental Bond")) {
      description.attackerAbility = attacker.ability
      return { type: "damage", value: [fixedDamage, fixedDamage] }
    }

    return { type: "damage", value: fixedDamage }
  }

  if (move.named("Super Fang", "Ruination")) {
    return { type: "damage", value: Math.max(1, Math.floor(defender.currentHp() / 2)) }
  }

  if (move.named("Final Gambit")) {
    return { type: "damage", value: attacker.currentHp() }
  }

  if (move.named("Endeavor")) {
    return { type: "damage", value: Math.max(0, defender.currentHp() - attacker.currentHp()) }
  }

  return null
}

const ATE_ABILITY_TYPES: Record<string, TypeName> = {
  Aerilate: "Flying",
  Galvanize: "Electric",
  Pixilate: "Fairy",
  Refrigerate: "Ice",
  Dragonize: "Dragon"
}

export function computeMoveType(ctx: CombatContext): { type: string; hasAteAbilityTypeChange: boolean } {
  const { attacker, defender, move, field, description } = ctx
  let type = move.type
  let hasAteAbilityTypeChange = false

  if (move.originalName === "Weather Ball") {
    const isMegaSol = attacker.hasAbility("Mega Sol")
    const weather = effectiveWeather(attacker, field)
    type = weather === "Sun" || weather === "Harsh Sunshine" ? "Fire" : weather === "Rain" || weather === "Heavy Rain" ? "Water" : weather === "Sand" ? "Rock" : weather === "Snow" ? "Ice" : "Normal"

    if (isMegaSol) {
      description.attackerAbility = attacker.ability
    } else {
      description.weather = field.weather
    }
    description.moveType = type as TypeName
  } else if (move.originalName === "Techno Blast") {
    if (attacker.hasItem("Burn Drive")) type = "Fire"
    else if (attacker.hasItem("Chill Drive")) type = "Ice"
    else if (attacker.hasItem("Douse Drive")) type = "Water"
    else if (attacker.hasItem("Shock Drive")) type = "Electric"

    if (type !== move.type) {
      description.attackerItem = attacker.item
      description.moveType = type as TypeName
    }
  } else if (move.originalName === "Terrain Pulse" && isGrounded(attacker, field)) {
    type = field.hasTerrain("Electric") ? "Electric" : field.hasTerrain("Grassy") ? "Grass" : field.hasTerrain("Misty") ? "Fairy" : field.hasTerrain("Psychic") ? "Psychic" : "Normal"
    description.terrain = field.terrain

    if (defender.types.includes("Dark" as TypeName) || (field.hasTerrain("Psychic") && isGrounded(defender, field))) {
      description.moveType = type as TypeName
    }
  } else if (move.originalName === "Nature Power") {
    type = field.hasTerrain("Electric") ? "Electric" : field.hasTerrain("Grassy") ? "Grass" : field.hasTerrain("Misty") ? "Fairy" : field.hasTerrain("Psychic") ? "Psychic" : "Normal"
    description.moveType = type as TypeName
  } else if (move.named("Aura Wheel")) {
    if (attacker.named("Morpeko")) type = "Electric"
    else if (attacker.named("Morpeko-Hangry")) type = "Dark"
  } else if (move.named("Raging Bull")) {
    if (attacker.named("Tauros-Paldea-Combat")) type = "Fighting"
    else if (attacker.named("Tauros-Paldea-Blaze")) type = "Fire"
    else if (attacker.named("Tauros-Paldea-Aqua")) type = "Water"
    field.defenderSide.isReflect = false
    field.defenderSide.isLightScreen = false
    field.defenderSide.isAuroraVeil = false
  } else if (move.named("Ivy Cudgel")) {
    if (attacker.named("Ogerpon") || attacker.name.includes("Ogerpon-Teal")) type = "Grass"
    else if (attacker.name.includes("Ogerpon-Cornerstone")) type = "Rock"
    else if (attacker.name.includes("Ogerpon-Hearthflame")) type = "Fire"
    else if (attacker.name.includes("Ogerpon-Wellspring")) type = "Water"
  } else if (move.named("Tera Starstorm") && attacker.named("Terapagos-Stellar")) {
    move.target = "allAdjacentFoes"
    type = "Stellar"
  } else if (move.allyPledge) {
    type = combinedPledgeType(move.name, move.allyPledge)
    description.moveType = type as TypeName
  } else if (move.named("Brick Break", "Psychic Fangs")) {
    field.defenderSide.isReflect = false
    field.defenderSide.isLightScreen = false
    field.defenderSide.isAuroraVeil = false
  }

  const noTypeChange = move.named("Revelation Dance", "Judgment", "Techno Blast", "Multi-Attack", "Natural Gift", "Weather Ball", "Terrain Pulse", "Nature Power", "Struggle") || (move.named("Tera Blast") && attacker.teraType)

  if (!noTypeChange) {
    const normal = type === "Normal"
    const ateType = ATE_ABILITY_TYPES[attacker.ability!]
    let isAteTypeChange = false

    if (normal && ateType) {
      type = ateType
      isAteTypeChange = true
    } else if (attacker.hasAbility("Liquid Voice") && !!move.flags.sound) {
      type = "Water"
      description.attackerAbility = attacker.ability
    } else if (attacker.hasAbility("Normalize")) {
      type = "Normal"
      isAteTypeChange = true
    }

    if (isAteTypeChange) {
      description.attackerAbility = attacker.ability
      hasAteAbilityTypeChange = true
    }
  }

  if (move.named("Tera Blast") && attacker.teraType) {
    type = attacker.teraType
  }

  move.type = type as TypeName

  return { type, hasAteAbilityTypeChange }
}

function combinedPledgeType(pledge: string, allyPledge: string): TypeName {
  const pledges = [pledge, allyPledge]

  if (pledges.includes("Fire Pledge") && pledges.includes("Grass Pledge")) return "Fire"
  if (pledges.includes("Fire Pledge")) return "Water"

  return "Grass"
}

export function rawTypeEffectiveness(attacker: Pokemon, defender: Pokemon, move: Move, field: Field): number {
  const isGhostRevealed = attacker.hasAbility("Scrappy", "Mind's Eye")

  const types = defender.effectiveTypes()

  const isRingTarget = defender.hasItem("Ring Target") && !defender.hasAbility("Klutz")

  if (move.named("Thousand Arrows") && types.includes("Flying")) {
    return 1
  }

  return types.reduce((effectiveness, type) => effectiveness * getMoveEffectiveness(move, type, isGhostRevealed, field.isGravity, isRingTarget), 1)
}

export function computeTypeEffectiveness(ctx: CombatContext): number {
  const { defender, move, field } = ctx
  const typeEffectiveness = naturalTypeEffectiveness(ctx)
  const shelled = teraShellEffectiveness(defender, move, typeEffectiveness)

  if (shelled !== undefined && defender.currentHp() === defender.maxHp() && ((!field.defenderSide.isSR && (!field.defenderSide.spikes || defender.hasType("Flying"))) || defender.hasItem("Heavy-Duty Boots"))) {
    ctx.description.defenderAbility = defender.ability
    return shelled
  }

  return typeEffectiveness
}

export function teraShellEffectiveness(defender: Pokemon, move: Move, typeEffectiveness: number): number | undefined {
  if (defender.name !== "Terapagos-Terastal" || !defender.hasAbility("Tera Shell") || move.named("Struggle") || typeEffectiveness < 1) return undefined

  return 0.5
}

export function naturalTypeEffectiveness(ctx: CombatContext): number {
  const { attacker, defender, move, field } = ctx

  let typeEffectiveness = rawTypeEffectiveness(attacker, defender, move, field)

  if (move.hasType("Ground") && !move.named("Thousand Arrows") && !field.isGravity && defender.hasItem("Air Balloon")) {
    typeEffectiveness = 0
  }

  if (typeEffectiveness === 0 && move.hasType("Ground") && defender.hasItem("Iron Ball") && !defender.hasAbility("Klutz")) {
    typeEffectiveness = 1
  }

  if (field.hasWeather("Strong Winds") && defender.hasType("Flying") && getType(move.type)!.effectiveness["Flying"]! > 1) {
    typeEffectiveness /= 2
    ctx.description.weather = field.weather
  }

  if (move.type === "Stellar") {
    typeEffectiveness = defender.teraType ? 2 : 1
  }

  return typeEffectiveness
}

function getShellSideArmCategory(attacker: Pokemon, defender: Pokemon, wonderRoom?: boolean): MoveCategory {
  let physicalDamage = attacker.stats.atk / defender.stats.def
  let specialDamage = attacker.stats.spa / defender.stats.spd

  if (wonderRoom) {
    physicalDamage = attacker.stats.atk / defender.stats.spd
    specialDamage = attacker.stats.spa / defender.stats.def
  }

  return physicalDamage > specialDamage ? "Physical" : "Special"
}

function getFixedDamage(attacker: Pokemon, move: Move): number {
  if (move.named("Seismic Toss", "Night Shade")) return attacker.level
  if (move.named("Dragon Rage")) return 40
  if (move.named("Sonic Boom")) return 20
  return 0
}

const ABILITY_IGNORING_ABILITIES = ["Mold Breaker", "Teravolt", "Turboblaze"] as const

const ABILITY_IGNORING_MOVES = ["Sunsteel Strike", "Moongeist Beam", "Photon Geyser", "Light That Burns the Sky", "Menacing Moonraze Maelstrom", "Searing Sunraze Smash", "G-Max Drum Solo", "G-Max Fireball", "G-Max Hydrosnipe"] as const

const MOLD_BREAKABLE_ABILITIES = new Set([
  "Armor Tail",
  "Aroma Veil",
  "Aura Break",
  "Aura Guard",
  "Battle Armor",
  "Big Pecks",
  "Bulletproof",
  "Clear Body",
  "Contrary",
  "Damp",
  "Dazzling",
  "Disguise",
  "Dry Skin",
  "Earth Eater",
  "Eelevate",
  "Filter",
  "Flash Fire",
  "Flower Gift",
  "Flower Veil",
  "Fluffy",
  "Friend Guard",
  "Fur Coat",
  "Good as Gold",
  "Grass Pelt",
  "Guard Dog",
  "Heatproof",
  "Heavy Metal",
  "Hyper Cutter",
  "Ice Face",
  "Ice Scales",
  "Illuminate",
  "Immunity",
  "Inner Focus",
  "Insomnia",
  "Keen Eye",
  "Leaf Guard",
  "Levitate",
  "Light Metal",
  "Lightning Rod",
  "Limber",
  "Magic Bounce",
  "Magma Armor",
  "Marvel Scale",
  "Mind's Eye",
  "Mirror Armor",
  "Motor Drive",
  "Multiscale",
  "Oblivious",
  "Overcoat",
  "Own Tempo",
  "Pastel Veil",
  "Punk Rock",
  "Purifying Salt",
  "Queenly Majesty",
  "Sand Veil",
  "Sap Sipper",
  "Shell Armor",
  "Shield Dust",
  "Simple",
  "Snow Cloak",
  "Solid Rock",
  "Soundproof",
  "Sticky Hold",
  "Storm Drain",
  "Sturdy",
  "Suction Cups",
  "Sweet Veil",
  "Tangled Feet",
  "Telepathy",
  "Tera Shell",
  "Thermal Exchange",
  "Thick Fat",
  "Unaware",
  "Vital Spirit",
  "Volt Absorb",
  "Water Absorb",
  "Water Bubble",
  "Water Veil",
  "Well-Baked Body",
  "White Smoke",
  "Wind Rider",
  "Wonder Guard",
  "Wonder Skin"
])

function isDefenderAbilityIgnored(defender: Pokemon): boolean {
  return !!defender.ability && MOLD_BREAKABLE_ABILITIES.has(defender.ability)
}

function ignoresDefenderAbility(attacker: Pokemon, move: Move): boolean {
  return attacker.hasAbility(...ABILITY_IGNORING_ABILITIES) || move.named(...ABILITY_IGNORING_MOVES)
}
