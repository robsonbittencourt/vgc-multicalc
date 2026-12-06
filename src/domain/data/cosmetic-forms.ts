const COSMETIC_FORMS = new Set([
  "Vivillon-Archipelago",
  "Vivillon-Continental",
  "Vivillon-Elegant",
  "Vivillon-Fancy",
  "Vivillon-Garden",
  "Vivillon-High-Plains",
  "Vivillon-Icy-Snow",
  "Vivillon-Jungle",
  "Vivillon-Marine",
  "Vivillon-Modern",
  "Vivillon-Monsoon",
  "Vivillon-Ocean",
  "Vivillon-Pokeball",
  "Vivillon-Polar",
  "Vivillon-River",
  "Vivillon-Sandstorm",
  "Vivillon-Savanna",
  "Vivillon-Sun",
  "Vivillon-Tundra",
  "Squawkabilly-Blue",
  "Squawkabilly-White",
  "Squawkabilly-Yellow",
  "Tatsugiri-Droopy",
  "Tatsugiri-Stretchy",
  "Tatsugiri-Droopy-Mega",
  "Tatsugiri-Stretchy-Mega",
  "Sinistea-Antique",
  "Polteageist-Antique",
  "Poltchageist-Artisan",
  "Sinistcha-Masterpiece",
  "Maushold-Four"
])

export function isCosmeticForm(name: string): boolean {
  return COSMETIC_FORMS.has(name)
}
