import { Pokemon } from "@multicalc/model"
import { spToEv } from "@multicalc/utils"
import { ENGLISH, Translate } from "@app/i18n/ui-text"

export async function toPokepasteText(pokemon: Pokemon, useSpsMode: boolean, includeTeraType: boolean, includePoints = true): Promise<string> {
  let text = `${nameForExport(pokemon.name)} @ ${pokemon.item}\nAbility: ${pokemon.ability.name}\nLevel: ${pokemon.level}\n`

  if (includeTeraType) {
    text += `Tera Type: ${pokemon.teraType}\n`
  }

  const description = useSpsMode ? spsDescription(pokemon) : evsDescription(pokemon)

  if (includePoints && description.length > 0) {
    text += `EVs: ${description}\n`
  }

  text += `${pokemon.nature} Nature\n`

  const moves = [pokemon.move1Name, pokemon.move2Name, pokemon.move3Name, pokemon.move4Name].filter(move => move && move !== "undefined" && move !== "")
  text += moves.map(move => `- ${move}`).join("\n") + "\n"

  return text
}

function nameForExport(name: string): string {
  if (name === "Aegislash-Shield" || name === "Aegislash-Blade") return "Aegislash"

  return name
}

export function evsDescription(pokemon: Pokemon, translate: Translate = ENGLISH): string {
  const evs: string[] = []

  const stats: [keyof typeof pokemon.sps, string][] = [
    ["hp", "HP"],
    ["atk", "Atk"],
    ["def", "Def"],
    ["spa", "SpA"],
    ["spd", "SpD"],
    ["spe", "Spe"]
  ]

  for (const [stat, label] of stats) {
    const ev = spToEv(pokemon.sps[stat])
    if (ev) evs.push(`${ev} ${translate(label)}`)
  }

  return evs.join(" / ")
}

export function spsDescription(pokemon: Pokemon, translate: Translate = ENGLISH): string {
  const sps: string[] = []

  if (pokemon.sps.hp) sps.push(`${pokemon.sps.hp} ${translate("HP")}`)
  if (pokemon.sps.atk) sps.push(`${pokemon.sps.atk} ${translate("Atk")}`)
  if (pokemon.sps.def) sps.push(`${pokemon.sps.def} ${translate("Def")}`)
  if (pokemon.sps.spa) sps.push(`${pokemon.sps.spa} ${translate("SpA")}`)
  if (pokemon.sps.spd) sps.push(`${pokemon.sps.spd} ${translate("SpD")}`)
  if (pokemon.sps.spe) sps.push(`${pokemon.sps.spe} ${translate("Spe")}`)

  return sps.join(" / ")
}
