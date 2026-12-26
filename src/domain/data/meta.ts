import { getAbilityData } from "@data/ability-data"
import { EMBEDDED_META } from "@data/embedded-meta"
import { getItemData } from "@data/item-data"
import { getMoveData } from "@data/move-data"
import { Moveset, publishMovesets } from "@data/moveset-data"
import { getNatureData } from "@data/nature-data"
import { getPokemonData } from "@data/pokemon-data"
import { publishMetaMoves } from "@data/pokemon-moveset"
import { SpeedData } from "@data/speed-data"
import { ItemName, MoveName } from "@data/types"

export interface MetaMoves {
  moves: MoveName[]
  items: ItemName[]
}

export interface Meta {
  regulation: string
  generatedAt: string
  usage: string[]
  sets: Record<string, Moveset>
  metaMoves: Record<string, MetaMoves>
  speed: Record<string, SpeedData>
}

export const META_SIZE = 50

let current: Meta = EMBEDDED_META

export function currentMeta(): Meta {
  return current
}

export function applyMeta(meta: Meta) {
  current = meta
  publishMovesets(meta.sets)
  publishMetaMoves(meta.metaMoves)
}

export function topUsageOf(meta: Meta, regulation: string): string[] {
  return isFromRegulation(meta, regulation) ? meta.usage : []
}

export function speedStatisticsOf(meta: Meta, regulation: string): Record<string, SpeedData> {
  return isFromRegulation(meta, regulation) ? meta.speed : {}
}

function isFromRegulation(meta: Meta, regulation: string): boolean {
  return meta.regulation.replace("-", "") === regulation
}

export function parseMeta(value: unknown): Meta | null {
  if (!isRecord(value)) return null

  const { regulation, generatedAt, usage, sets, metaMoves, speed } = value

  if (typeof regulation !== "string" || typeof generatedAt !== "string" || !Array.isArray(usage) || !isRecord(sets) || !isRecord(metaMoves) || !isRecord(speed)) return null

  const knownUsage = usage.filter(isKnownPokemon)

  if (knownUsage.length === 0) return null

  return {
    regulation,
    generatedAt,
    usage: knownUsage,
    sets: knownEntries(sets, isKnownSet),
    metaMoves: knownEntries(metaMoves, isMetaMoves),
    speed: knownEntries(speed, isSpeedData)
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isKnownPokemon(name: unknown): name is string {
  return typeof name === "string" && getPokemonData(name)?.name === name
}

function knownEntries<T>(entries: Record<string, unknown>, isValid: (value: unknown) => value is T): Record<string, T> {
  return Object.fromEntries(Object.entries(entries).filter((entry): entry is [string, T] => isKnownPokemon(entry[0]) && isValid(entry[1])))
}

function isKnownSet(value: unknown): value is Moveset {
  if (!isRecord(value) || !isRecord(value["sps"])) return false

  return isName(value["ability"], getAbilityData) && isName(value["nature"], getNatureData) && isNameList(value["moves"], getMoveData) && value["moves"].length > 0 && isNameList(value["items"], getItemData)
}

function isMetaMoves(value: unknown): value is MetaMoves {
  return isRecord(value) && isNameList(value["moves"], getMoveData) && isNameList(value["items"], getItemData)
}

function isSpeedData(value: unknown): value is SpeedData {
  return isRecord(value) && Array.isArray(value["statistics"])
}

function isNameList(value: unknown, find: (name: string) => object | undefined): value is string[] {
  return Array.isArray(value) && value.every(name => isName(name, find))
}

function isName(value: unknown, find: (name: string) => object | undefined): value is string {
  return typeof value === "string" && find(value) !== undefined
}
