import { getItemData } from "@data/item-data"
import { getPokemonData } from "@data/pokemon-data"
import { getBasePokemonNameFromItem, MEGA_FORM_MAPPING, MEGA_FORM_REVERSE_MAPPING } from "@data/mega-stone-data"

export function isMegaStone(item: string): boolean {
  return getItemData(item)?.isMegaStone ?? false
}

export function isMega(pokemonName: string): boolean {
  return pokemonName.includes("-Mega-") || pokemonName.endsWith("-Mega")
}

export function getBaseName(megaName: string, baseFormAbility?: string): string {
  const baseName = MEGA_FORM_REVERSE_MAPPING[megaName] ?? megaName.replace(/-Mega-[A-Z]$/, "").replace(/-Mega$/, "")

  if (!baseFormAbility) return baseName

  const formWithAbility = Object.keys(MEGA_FORM_MAPPING).find(form => MEGA_FORM_MAPPING[form] === megaName && getPokemonData(form)!.abilities!.some(ability => ability === baseFormAbility))

  return formWithAbility ?? baseName
}

export function extractMegaStoneLetter(item: string): string | null {
  const match = item.match(/([A-Z])$/)

  return match ? match[1] : null
}

export function getMegaFormName(pokemonName: string, item: string): string {
  const megaStoneLetter = extractMegaStoneLetter(item)

  return MEGA_FORM_MAPPING[pokemonName] ?? (megaStoneLetter ? pokemonName + "-Mega-" + megaStoneLetter : pokemonName + "-Mega")
}

export function isMegaStoneCompatible(pokemonName: string, item: string): boolean {
  if (!isMegaStone(item)) return false

  const itemBaseName = getBasePokemonNameFromItem(item)!

  const reverseMappedName = MEGA_FORM_REVERSE_MAPPING[pokemonName] || pokemonName
  const baseFormName = reverseMappedName.replace(/-Mega-[A-Z]?$/, "").replace(/-Mega$/, "")
  const baseNameMatches = baseFormName === itemBaseName || baseFormName.startsWith(itemBaseName + "-")

  if (!baseNameMatches) return false

  const megaStoneLetter = extractMegaStoneLetter(getItemData(item)!.name)
  const expectedMegaForm = MEGA_FORM_MAPPING[baseFormName] ?? MEGA_FORM_MAPPING[itemBaseName] ?? (megaStoneLetter ? `${baseFormName}-Mega-${megaStoneLetter}` : `${baseFormName}-Mega`)

  if (pokemonName === expectedMegaForm) return true

  return pokemonName === baseFormName && getPokemonData(expectedMegaForm) !== undefined
}
