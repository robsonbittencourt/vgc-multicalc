const pokemon = (name, baseSpeed, abilities) => ({ name, baseSpeed, abilities, group: "Regular" })
const set = (nature, sps) => ({ ability: "Blaze", nature, teraType: "Fire", sps, moves: ["Heat Wave"], items: ["Life Orb"] })

export const spread = (hp, atk, def, spa, spd, spe) => ({ hp, atk, def, spa, spd, spe })

export const gameData = {
  pokemon: {
    charizard: pokemon("Charizard", 100, ["Blaze", "Solar Power"]),
    charizardmegay: pokemon("Charizard-Mega-Y", 100, ["Drought"]),
    clefable: pokemon("Clefable", 60, ["Magic Guard"]),
    floetteeternal: pokemon("Floette-Eternal", 92, ["Flower Veil"]),
    floettemega: pokemon("Floette-Mega", 102, ["Fairy Aura"]),
    tatsugiri: pokemon("Tatsugiri", 82, ["Commander"]),
    tatsugiridroopy: pokemon("Tatsugiri-Droopy", 82, ["Commander"]),
    aegislashshield: pokemon("Aegislash-Shield", 60, ["Stance Change"])
  },
  items: { charizarditey: "Charizardite Y", floettite: "Floettite", lifeorb: "Life Orb", choicescarf: "Choice Scarf", focussash: "Focus Sash" },
  abilities: { blaze: "Blaze", drought: "Drought", magicguard: "Magic Guard" },
  moves: Object.fromEntries(
    [
      ["Heat Wave", 95],
      ["Weather Ball", 50],
      ["Solar Beam", 120],
      ["Protect", 0],
      ["Tailwind", 0]
    ].map(([name, power]) => [name.toLowerCase().replace(" ", ""), { name, power, category: power ? "Special" : "Status" }])
  ),
  natures: {
    modest: { name: "Modest", plus: "spa", minus: "atk" },
    timid: { name: "Timid", plus: "spe", minus: "atk" },
    bold: { name: "Bold", plus: "def", minus: "atk" },
    quiet: { name: "Quiet", plus: "spa", minus: "spe" }
  },
  cosmeticForms: { tatsugiridroopy: "tatsugiri" },
  megaForms: { "charizard|charizarditey": "Charizard-Mega-Y", "floetteeternal|floettite": "Floette-Mega" },
  megaBases: { charizardmegay: "Charizard", floettemega: "Floette-Eternal" },
  current: { usage: [], sets: { Charizard: set("Timid", spread(1, 0, 1, 32, 0, 32)), "Charizard-Mega-Y": set("Timid", spread(1, 0, 1, 32, 0, 32)), Clefable: set("Bold", spread(32, 0, 32, 0, 2, 0)) } }
}

export function team(overrides, ...members) {
  return { source: "limitless", id: "t/1", event: "Weekly", players: 64, player: "ana", placement: 1, date: "2026-12-26", members, ...overrides }
}

export function member(overrides = {}) {
  return { base: "Charizard", form: "Charizard", item: "Life Orb", ability: "Blaze", nature: "Timid", moves: ["Heat Wave", "Protect", "Solar Beam", "Tailwind"], sps: null, ...overrides }
}
