import { GameType, Terrain, Weather } from "@multicalc/types"

export class Field {
  readonly weather: Weather
  readonly terrain: Terrain
  readonly isBeadsOfRuin: boolean
  readonly isSwordOfRuin: boolean
  readonly isTabletsOfRuin: boolean
  readonly isVesselOfRuin: boolean
  readonly isMagicRoom: boolean
  readonly isWonderRoom: boolean
  readonly isGravity: boolean
  readonly isTrickRoom: boolean
  readonly isNeutralizingGas: boolean
  readonly isUnnerve: boolean
  readonly isFairyAura: boolean
  readonly strongWeathersInField?: Weather[]
  readonly attackerSide: FieldSide
  readonly defenderSide: FieldSide

  constructor(
    options: {
      weather?: Weather
      terrain?: Terrain
      isBeadsOfRuin?: boolean
      isSwordOfRuin?: boolean
      isTabletsOfRuin?: boolean
      isVesselOfRuin?: boolean
      isMagicRoom?: boolean
      isWonderRoom?: boolean
      isGravity?: boolean
      isTrickRoom?: boolean
      isNeutralizingGas?: boolean
      isUnnerve?: boolean
      isFairyAura?: boolean
      strongWeathersInField?: Weather[]
      attackerSide?: FieldSide
      defenderSide?: FieldSide
    } = {}
  ) {
    this.weather = options.weather ?? null
    this.terrain = options.terrain ?? null
    this.isBeadsOfRuin = options.isBeadsOfRuin ?? false
    this.isSwordOfRuin = options.isSwordOfRuin ?? false
    this.isTabletsOfRuin = options.isTabletsOfRuin ?? false
    this.isVesselOfRuin = options.isVesselOfRuin ?? false
    this.isMagicRoom = options.isMagicRoom ?? false
    this.isWonderRoom = options.isWonderRoom ?? false
    this.isGravity = options.isGravity ?? false
    this.isTrickRoom = options.isTrickRoom ?? false
    this.isNeutralizingGas = options.isNeutralizingGas ?? false
    this.isUnnerve = options.isUnnerve ?? false
    this.isFairyAura = options.isFairyAura ?? false
    this.strongWeathersInField = options.strongWeathersInField ?? []
    this.attackerSide = options.attackerSide ?? new FieldSide()
    this.defenderSide = options.defenderSide ?? new FieldSide()
  }
}

export function hasSunWeather(field: Field): boolean {
  return field.weather === "Sun" || field.weather === "Harsh Sunshine"
}

export function hasRainWeather(field: Field): boolean {
  return field.weather === "Rain" || field.weather === "Heavy Rain"
}

export class FieldSide {
  readonly gameType: GameType
  readonly isCriticalHit: boolean
  readonly isHelpingHand: boolean
  readonly isBattery: boolean
  readonly isPowerSpot: boolean
  readonly isSteelySpirit: boolean
  readonly isTailwind: boolean
  readonly isReflect: boolean
  readonly isLightScreen: boolean
  readonly isAuroraVeil: boolean
  readonly isFriendGuard: boolean
  readonly spikes: number
  readonly isSR: boolean
  readonly isSeeded: boolean
  readonly isAlternatingProtect: boolean
  readonly isAquaRing: boolean
  readonly isIngrain: boolean
  readonly isProtected: boolean

  constructor(
    options: {
      gameType?: GameType
      isCriticalHit?: boolean
      isHelpingHand?: boolean
      isBattery?: boolean
      isPowerSpot?: boolean
      isSteelySpirit?: boolean
      isTailwind?: boolean
      isReflect?: boolean
      isLightScreen?: boolean
      isAuroraVeil?: boolean
      isFriendGuard?: boolean
      spikes?: number
      isSR?: boolean
      isSeeded?: boolean
      isAlternatingProtect?: boolean
      isAquaRing?: boolean
      isIngrain?: boolean
      isProtected?: boolean
    } = {}
  ) {
    this.gameType = options.gameType ?? "Doubles"
    this.isCriticalHit = options.isCriticalHit ?? false
    this.isHelpingHand = options.isHelpingHand ?? false
    this.isBattery = options.isBattery ?? false
    this.isPowerSpot = options.isPowerSpot ?? false
    this.isSteelySpirit = options.isSteelySpirit ?? false
    this.isTailwind = options.isTailwind ?? false
    this.isReflect = options.isReflect ?? false
    this.isLightScreen = options.isLightScreen ?? false
    this.isAuroraVeil = options.isAuroraVeil ?? false
    this.isFriendGuard = options.isFriendGuard ?? false
    this.spikes = options.spikes ?? 0
    this.isSR = options.isSR ?? false
    this.isSeeded = options.isSeeded ?? false
    this.isAlternatingProtect = options.isAlternatingProtect ?? false
    this.isAquaRing = options.isAquaRing ?? false
    this.isIngrain = options.isIngrain ?? false
    this.isProtected = options.isProtected ?? false
  }
}
