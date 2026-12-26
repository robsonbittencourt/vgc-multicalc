import { toID } from "@data/id"
import { AbilityName, ItemName, MoveName, NatureName, StatsTable, TypeName } from "@data/types"

export interface Moveset {
  ability: AbilityName
  nature: NatureName
  teraType: TypeName
  sps: StatsTable
  moves: readonly [MoveName, ...MoveName[]]
  items: readonly ItemName[]
}

export const MOVESETS = {
  Bulbasaur: {
    ability: "Chlorophyll",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Sludge Bomb", "Giga Drain", "Weather Ball", "Growth"],
    items: ["Eviolite"]
  },
  Ivysaur: {
    ability: "Overgrow",
    nature: "Sassy",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Giga Drain", "Knock Off", "Synthesis", "Toxic"],
    items: ["Black Sludge", "Eviolite"]
  },
  Venusaur: {
    ability: "Chlorophyll",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Leaf Storm", "Sludge Bomb", "Protect", "Sleep Powder"],
    items: ["Focus Sash", "Life Orb", "Wide Lens", "Sitrus Berry"]
  },
  "Venusaur-Mega": {
    ability: "Thick Fat",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Earth Power", "Sludge Bomb", "Giga Drain", "Protect"],
    items: ["Venusaurite"]
  },
  Charmander: {
    ability: "Solar Power",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Overheat", "Focus Blast", "Fire Blast", "Weather Ball"],
    items: ["Choice Scarf"]
  },
  Charmeleon: {
    ability: "Blaze",
    nature: "Lonely",
    teraType: "Dragon",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Flare Blitz", "Dragon Claw", "Tera Blast", "Dragon Dance"],
    items: ["Life Orb", "Salac Berry"]
  },
  Charizard: {
    ability: "Blaze",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 28,
      atk: 0,
      def: 14,
      spa: 3,
      spd: 0,
      spe: 21
    },
    moves: ["Heat Wave", "Scorching Sands", "Weather Ball", "Protect"],
    items: ["Charizardite Y"]
  },
  "Charizard-Mega-X": {
    ability: "Tough Claws",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Flare Blitz", "Dragon Claw", "Dragon Dance", "Protect"],
    items: ["Charizardite X"]
  },
  "Charizard-Mega-Y": {
    ability: "Drought",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 28,
      atk: 0,
      def: 14,
      spa: 3,
      spd: 0,
      spe: 21
    },
    moves: ["Heat Wave", "Scorching Sands", "Weather Ball", "Protect"],
    items: ["Charizardite Y"]
  },
  Squirtle: {
    ability: "Torrent",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Hydro Pump", "Ice Beam", "Rapid Spin", "Shell Smash"],
    items: ["Eviolite"]
  },
  Wartortle: {
    ability: "Torrent",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Rapid Spin", "Surf", "Shell Smash", "Ice Beam"],
    items: ["Eviolite"]
  },
  Blastoise: {
    ability: "Rain Dish",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Water Spout", "Dark Pulse", "Protect", "Shell Smash"],
    items: ["Blastoisinite"]
  },
  "Blastoise-Mega": {
    ability: "Mega Launcher",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Water Spout", "Dark Pulse", "Protect", "Shell Smash"],
    items: ["Blastoisinite"]
  },
  Caterpie: {
    ability: "Shield Dust",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Bite", "Tackle", "Electroweb", "String Shot"],
    items: ["Eviolite"]
  },
  Metapod: {
    ability: "Shed Skin",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Electroweb", "Harden", "Iron Defense"],
    items: ["Eviolite"]
  },
  Butterfree: {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Bug Buzz", "Confusion", "Protect"],
    items: ["Leftovers"]
  },
  Weedle: {
    ability: "Shield Dust",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Poison Sting", "Facade", "Electroweb", "String Shot"],
    items: ["Eviolite"]
  },
  Kakuna: {
    ability: "Shed Skin",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Electroweb", "Poison Sting", "Facade", "String Shot"],
    items: ["Eviolite"]
  },
  Beedrill: {
    ability: "Sniper",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Drill Run", "Poison Jab", "U-turn", "Protect"],
    items: ["Beedrillite"]
  },
  "Beedrill-Mega": {
    ability: "Adaptability",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Drill Run", "Poison Jab", "U-turn", "Protect"],
    items: ["Beedrillite"]
  },
  Pidgey: {
    ability: "Keen Eye",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Brave Bird", "Facade", "Protect"],
    items: ["Eviolite"]
  },
  Pidgeotto: {
    ability: "Keen Eye",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Facade", "Fly", "Protect"],
    items: ["Eviolite"]
  },
  Pidgeot: {
    ability: "Keen Eye",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Heat Wave", "Protect", "Tailwind"],
    items: ["Pidgeotite"]
  },
  "Pidgeot-Mega": {
    ability: "No Guard",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Heat Wave", "Protect", "Tailwind"],
    items: ["Pidgeotite"]
  },
  Rattata: {
    ability: "Run Away",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Bite", "Counter", "Protect"],
    items: ["Eviolite"]
  },
  "Rattata-Alola": {
    ability: "Gluttony",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Bite", "Counter", "Protect"],
    items: ["Eviolite"]
  },
  Raticate: {
    ability: "Guts",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Facade", "Super Fang", "Sucker Punch", "Protect"],
    items: ["Toxic Orb", "Life Orb"]
  },
  "Raticate-Alola": {
    ability: "Gluttony",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Bite", "Counter", "Protect"],
    items: ["Leftovers"]
  },
  Spearow: {
    ability: "Keen Eye",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Assurance", "Astonish", "Protect"],
    items: ["Eviolite"]
  },
  Fearow: {
    ability: "Keen Eye",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Assurance", "Drill Peck", "Protect"],
    items: ["Leftovers"]
  },
  Ekans: {
    ability: "Intimidate",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Gunk Shot", "Earthquake", "Knock Off", "Glare"],
    items: ["Eviolite"]
  },
  Arbok: {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Earthquake", "Crunch", "Glare", "Poison Jab"],
    items: ["Leftovers"]
  },
  Pikachu: {
    ability: "Lightning Rod",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Fake Out", "Nuzzle", "Endeavor", "Helping Hand"],
    items: ["Focus Sash", "Light Ball"]
  },
  Raichu: {
    ability: "Lightning Rod",
    nature: "Bold",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 0,
      def: 11,
      spa: 0,
      spd: 0,
      spe: 23
    },
    moves: ["Volt Switch", "Fake Out", "Nuzzle", "Endeavor"],
    items: ["Assault Vest", "Focus Sash", "Zap Plate", "Sitrus Berry"]
  },
  "Raichu-Alola": {
    ability: "Surge Surfer",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 30
    },
    moves: ["Thunderbolt", "Surf", "Volt Switch", "Helping Hand"],
    items: ["Sitrus Berry"]
  },
  "Raichu-Mega-X": {
    ability: "Electric Surge",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 0,
      def: 11,
      spa: 0,
      spd: 0,
      spe: 23
    },
    moves: ["Volt Tackle", "Volt Switch", "Fake Out", "Feint"],
    items: ["Raichunite X"]
  },
  "Raichu-Mega-Y": {
    ability: "No Guard",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 26,
      atk: 0,
      def: 14,
      spa: 0,
      spd: 0,
      spe: 26
    },
    moves: ["Focus Blast", "Zap Cannon", "Fake Out", "Protect"],
    items: ["Raichunite Y"]
  },
  Sandshrew: {
    ability: "Sand Rush",
    nature: "Impish",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Leech Life", "Knock Off", "Rapid Spin"],
    items: ["Eviolite"]
  },
  "Sandshrew-Alola": {
    ability: "Slush Rush",
    nature: "Jolly",
    teraType: "Fairy",
    sps: {
      hp: 6,
      atk: 30,
      def: 5,
      spa: 0,
      spd: 0,
      spe: 25
    },
    moves: ["Earthquake", "Rapid Spin", "Triple Axel", "Swords Dance"],
    items: ["Eviolite", "Loaded Dice"]
  },
  Sandslash: {
    ability: "Sand Rush",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Earthquake", "Knock Off", "Leech Life"],
    items: ["Life Orb"]
  },
  "Sandslash-Alola": {
    ability: "Slush Rush",
    nature: "Careful",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 0,
      spd: 31,
      spe: 2
    },
    moves: ["Spikes", "Icicle Crash", "Knock Off", "Rapid Spin"],
    items: ["Leftovers"]
  },
  "Nidoran-F": {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Beat Up", "Bite", "Protect"],
    items: ["Eviolite"]
  },
  Nidorina: {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Beat Up", "Bite", "Protect"],
    items: ["Eviolite"]
  },
  Nidoqueen: {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Avalanche", "Earthquake", "Protect"],
    items: ["Leftovers"]
  },
  "Nidoran-M": {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Beat Up", "Chip Away", "Poison Jab", "Protect"],
    items: ["Eviolite"]
  },
  Nidorino: {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Beat Up", "Body Slam", "Dig", "Protect"],
    items: ["Eviolite"]
  },
  Nidoking: {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Avalanche", "Beat Up", "Earthquake", "Protect"],
    items: ["Leftovers"]
  },
  Clefairy: {
    ability: "Friend Guard",
    nature: "Bold",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 22,
      spa: 0,
      spd: 11,
      spe: 0
    },
    moves: ["Follow Me", "Protect", "Helping Hand", "Encore"],
    items: ["Eviolite"]
  },
  Clefable: {
    ability: "Unaware",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Moonblast", "Follow Me", "Helping Hand", "Protect"],
    items: ["Rocky Helmet", "Sitrus Berry", "Leftovers", "Babiri Berry", "Focus Band"]
  },
  "Clefable-Mega": {
    ability: "Magic Bounce",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Moonblast", "Follow Me", "Helping Hand", "Protect"],
    items: ["Clefablite"]
  },
  Vulpix: {
    ability: "Drought",
    nature: "Calm",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 1,
      spd: 32,
      spe: 0
    },
    moves: ["Weather Ball", "Will-O-Wisp", "Healing Wish", "Roar"],
    items: ["Heat Rock"]
  },
  "Vulpix-Alola": {
    ability: "Snow Warning",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Foul Play", "Freeze-Dry", "Aurora Veil", "Encore"],
    items: ["Icy Rock", "Focus Sash", "Choice Scarf"]
  },
  Ninetales: {
    ability: "Drought",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Solar Beam", "Heat Wave", "Fake Tears"],
    items: ["Choice Scarf", "Life Orb", "Light Clay", "Heat Rock", "Choice Specs", "Focus Sash", "Charcoal", "Assault Vest"]
  },
  "Ninetales-Alola": {
    ability: "Snow Warning",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Aurora Veil", "Encore", "Protect"],
    items: ["Light Clay", "Focus Sash", "Never-Melt Ice", "Choice Scarf"]
  },
  Jigglypuff: {
    ability: "Friend Guard",
    nature: "Relaxed",
    teraType: "Ghost",
    sps: {
      hp: 4,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 30,
      spe: 0
    },
    moves: ["Knock Off", "Protect", "Perish Song", "Heal Pulse"],
    items: ["Eviolite"]
  },
  Wigglytuff: {
    ability: "Competitive",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Wish", "Protect", "Stealth Rock"],
    items: ["Life Orb", "Leftovers", "Heat Rock"]
  },
  Zubat: {
    ability: "Inner Focus",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Fly", "Sludge Bomb", "Air Slash", "Protect"],
    items: ["Eviolite"]
  },
  Golbat: {
    ability: "Inner Focus",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Sky Attack", "Fly", "Protect"],
    items: ["Eviolite"]
  },
  Oddish: {
    ability: "Chlorophyll",
    nature: "Sassy",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 2,
      def: 15,
      spa: 2,
      spd: 15,
      spe: 0
    },
    moves: ["Sludge Bomb", "Strength Sap", "Leech Seed", "Toxic"],
    items: ["Eviolite"]
  },
  Gloom: {
    ability: "Stench",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 2,
      def: 23,
      spa: 2,
      spd: 7,
      spe: 0
    },
    moves: ["Strength Sap", "Sludge Bomb", "Leech Seed", "Toxic"],
    items: ["Eviolite"]
  },
  Vileplume: {
    ability: "Chlorophyll",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Leaf Storm", "After You", "Protect", "Sleep Powder"],
    items: ["Focus Sash", "Occa Berry", "Life Orb", "Leftovers"]
  },
  Paras: {
    ability: "Effect Spore",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Brick Break", "Bug Bite", "Protect"],
    items: ["Eviolite"]
  },
  Parasect: {
    ability: "Effect Spore",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Brick Break", "Bug Bite", "Protect"],
    items: ["Leftovers"]
  },
  Venonat: {
    ability: "Compound Eyes",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 23,
      spa: 0,
      spd: 10,
      spe: 0
    },
    moves: ["Sleep Powder", "Rage Powder", "Toxic", "Disable"],
    items: ["Eviolite"]
  },
  Venomoth: {
    ability: "Tinted Lens",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Quiver Dance", "Bug Buzz", "Sludge Wave", "Psychic"],
    items: ["Heavy-Duty Boots"]
  },
  Diglett: {
    ability: "Arena Trap",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Earthquake", "Foul Play", "Sucker Punch", "Endeavor"],
    items: ["Focus Sash"]
  },
  "Diglett-Alola": {
    ability: "Tangling Hair",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 6,
      atk: 30,
      def: 5,
      spa: 0,
      spd: 0,
      spe: 25
    },
    moves: ["Earthquake", "Rock Blast", "Stealth Rock", "Memento"],
    items: ["Life Orb", "Focus Sash", "Heat Rock"]
  },
  Dugtrio: {
    ability: "Arena Trap",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Endeavor", "Protect", "Stomping Tantrum", "Helping Hand"],
    items: ["Focus Sash"]
  },
  "Dugtrio-Alola": {
    ability: "Tangling Hair",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Stealth Rock", "Earthquake", "Iron Head", "Stone Edge"],
    items: ["Life Orb"]
  },
  Meowth: {
    ability: "Technician",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 30,
      def: 10,
      spa: 0,
      spd: 0,
      spe: 25
    },
    moves: ["U-turn", "Aerial Ace", "Fake Out", "Feint"],
    items: ["Life Orb", "Loaded Dice", "Eviolite"]
  },
  "Meowth-Alola": {
    ability: "Technician",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 25,
      spd: 15,
      spe: 25
    },
    moves: ["Thunderbolt", "Dark Pulse", "Icy Wind", "Nasty Plot"],
    items: ["Life Orb", "Eviolite"]
  },
  "Meowth-Galar": {
    ability: "Tough Claws",
    nature: "Impish",
    teraType: "Bug",
    sps: {
      hp: 6,
      atk: 20,
      def: 30,
      spa: 0,
      spd: 5,
      spe: 5
    },
    moves: ["Iron Head", "U-turn", "Fake Out", "Stealth Rock"],
    items: ["Eviolite"]
  },
  Persian: {
    ability: "Technician",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Last Resort", "U-turn", "Fake Out", "Protect"],
    items: ["Silk Scarf", "Scope Lens"]
  },
  "Persian-Alola": {
    ability: "Fur Coat",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Snarl", "Fake Out", "Helping Hand", "Thunder Wave"],
    items: ["Sitrus Berry", "Chople Berry", "Adrenaline Orb", "Assault Vest", "Roseli Berry", "Expert Belt"]
  },
  Psyduck: {
    ability: "Swift Swim",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 30,
      spd: 5,
      spe: 30
    },
    moves: ["Ice Beam", "Surf", "Psychic", "Nasty Plot"],
    items: ["Eviolite"]
  },
  Golduck: {
    ability: "Cloud Nine",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Nasty Plot", "Psyshock", "Hydro Pump", "Encore"],
    items: ["Life Orb"]
  },
  Mankey: {
    ability: "Defiant",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Close Combat", "Earthquake", "Ice Punch", "U-turn"],
    items: ["Choice Scarf", "Eviolite"]
  },
  Primeape: {
    ability: "Defiant",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Stealth Rock", "Close Combat", "Rage Fist", "U-turn"],
    items: ["Eviolite"]
  },
  Growlithe: {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Flamethrower", "Wild Charge", "Psychic Fangs"],
    items: ["Choice Scarf", "Eviolite", "Choice Band", "Assault Vest", "Heavy-Duty Boots", "Leftovers", "Heat Rock", "Expert Belt"]
  },
  "Growlithe-Hisui": {
    ability: "Rock Head",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 6,
      atk: 30,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 30
    },
    moves: ["Head Smash", "Flare Blitz", "Psychic Fangs", "Sleep Talk"],
    items: ["Choice Scarf", "Eviolite"]
  },
  Arcanine: {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Flare Blitz", "Wild Charge", "Extreme Speed", "Snarl"],
    items: ["Assault Vest", "Sitrus Berry", "Focus Sash", "Choice Specs", "Mirror Herb", "Choice Band", "Rocky Helmet"]
  },
  "Arcanine-Hisui": {
    ability: "Rock Head",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Head Smash", "Flare Blitz", "Extreme Speed", "Protect"],
    items: ["Focus Sash", "Choice Band", "Life Orb"]
  },
  Poliwag: {
    ability: "Water Absorb",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 0,
      def: 15,
      spa: 25,
      spd: 0,
      spe: 25
    },
    moves: ["Hydro Pump", "Psychic", "Hypnosis", "Protect"],
    items: ["Life Orb"]
  },
  Poliwhirl: {
    ability: "Swift Swim",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Icy Wind", "Encore", "Protect", "Haze"],
    items: ["Focus Sash", "Eviolite"]
  },
  Poliwrath: {
    ability: "Water Absorb",
    nature: "Careful",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 1
    },
    moves: ["Bulk Up", "Substitute", "Drain Punch", "Knock Off"],
    items: ["Leftovers"]
  },
  Abra: {
    ability: "Magic Guard",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Psychic", "Shadow Ball", "Dream Eater", "Protect"],
    items: ["Eviolite"]
  },
  Kadabra: {
    ability: "Synchronize",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Charge Beam", "Confusion", "Dazzling Gleam", "Protect"],
    items: ["Eviolite"]
  },
  Alakazam: {
    ability: "Inner Focus",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Light Screen", "Reflect", "Speed Swap", "Psychic"],
    items: ["Alakazite"]
  },
  "Alakazam-Mega": {
    ability: "Trace",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Light Screen", "Reflect", "Speed Swap", "Psychic"],
    items: ["Alakazite"]
  },
  Machop: {
    ability: "Guts",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Brick Break", "Close Combat", "Protect"],
    items: ["Eviolite"]
  },
  Machoke: {
    ability: "Guts",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Brick Break", "Close Combat", "Protect"],
    items: ["Eviolite"]
  },
  Machamp: {
    ability: "No Guard",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Dynamic Punch", "Stone Edge", "Ice Punch", "Bullet Punch"],
    items: ["Lum Berry"]
  },
  Bellsprout: {
    ability: "Chlorophyll",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Solar Beam", "Sludge Bomb", "Weather Ball", "Sleep Powder"],
    items: ["Life Orb"]
  },
  Weepinbell: {
    ability: "Chlorophyll",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 32,
      def: 14,
      spa: 0,
      spd: 19,
      spe: 0
    },
    moves: ["Seed Bomb", "Power Whip", "Swords Dance", "Protect"],
    items: ["Eviolite"]
  },
  Victreebel: {
    ability: "Chlorophyll",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 25,
      atk: 0,
      def: 9,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Strength Sap", "Sludge Bomb", "Protect", "Energy Ball"],
    items: ["Victreebelite"]
  },
  "Victreebel-Mega": {
    ability: "Innards Out",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 25,
      atk: 0,
      def: 9,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Strength Sap", "Sludge Bomb", "Protect", "Energy Ball"],
    items: ["Victreebelite"]
  },
  Tentacool: {
    ability: "Clear Body",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Gunk Shot", "Knock Off", "Flip Turn", "Rapid Spin"],
    items: ["Eviolite"]
  },
  Tentacruel: {
    ability: "Clear Body",
    nature: "Modest",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Sludge Bomb", "Muddy Water", "Tera Blast", "Ice Beam"],
    items: ["Choice Specs"]
  },
  Geodude: {
    ability: "Sturdy",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 1,
      atk: 25,
      def: 15,
      spa: 0,
      spd: 25,
      spe: 0
    },
    moves: ["Explosion", "Earthquake", "Rock Blast", "Stealth Rock"],
    items: ["Custap Berry", "Eviolite", "Oran Berry", "Heavy-Duty Boots", "Leftovers", "Stone Plate", "Rocky Helmet", "Choice Band", "Heat Rock", "Focus Sash", "Loaded Dice"]
  },
  "Geodude-Alola": {
    ability: "Galvanize",
    nature: "Impish",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 2,
      def: 32,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Explosion", "Earthquake", "Body Slam", "Protect"],
    items: ["Eviolite", "Salac Berry", "Focus Sash"]
  },
  Graveler: {
    ability: "Sturdy",
    nature: "Impish",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Rock Slide", "Explosion", "Protect"],
    items: ["Eviolite"]
  },
  "Graveler-Alola": {
    ability: "Galvanize",
    nature: "Impish",
    teraType: "Electric",
    sps: {
      hp: 17,
      atk: 23,
      def: 11,
      spa: 0,
      spd: 15,
      spe: 0
    },
    moves: ["Body Slam", "Rock Slide", "Explosion", "Protect"],
    items: ["Eviolite"]
  },
  Golem: {
    ability: "Sturdy",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Explosion", "Earthquake", "Rock Blast", "Stealth Rock"],
    items: ["Custap Berry", "Focus Sash", "Loaded Dice"]
  },
  "Golem-Alola": {
    ability: "Magnet Pull",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Wild Charge", "Brick Break", "Earthquake", "Fire Punch"],
    items: ["Choice Band"]
  },
  Ponyta: {
    ability: "Run Away",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Bounce", "Double Kick", "Protect"],
    items: ["Eviolite"]
  },
  "Ponyta-Galar": {
    ability: "Run Away",
    nature: "Jolly",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bounce", "Double Kick", "Double-Edge", "Protect"],
    items: ["Eviolite"]
  },
  Rapidash: {
    ability: "Run Away",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Bounce", "Double Kick", "Protect"],
    items: ["Leftovers"]
  },
  "Rapidash-Galar": {
    ability: "Run Away",
    nature: "Jolly",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bounce", "Drill Run", "Giga Impact", "Protect"],
    items: ["Leftovers"]
  },
  Slowpoke: {
    ability: "Regenerator",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Surf", "Psychic", "Slack Off", "Thunder Wave"],
    items: ["Eviolite"]
  },
  "Slowpoke-Galar": {
    ability: "Gluttony",
    nature: "Brave",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Liquidation", "Zen Headbutt", "Trick Room", "Belly Drum"],
    items: ["Aguav Berry", "Sitrus Berry"]
  },
  Slowbro: {
    ability: "Oblivious",
    nature: "Relaxed",
    teraType: "Water",
    sps: {
      hp: 31,
      atk: 0,
      def: 3,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Ice Beam", "Body Press", "Skill Swap", "Trick Room"],
    items: ["Slowbronite"]
  },
  "Slowbro-Galar": {
    ability: "Quick Draw",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Psychic", "Sludge Bomb", "Shadow Ball", "Focus Blast"],
    items: ["Choice Scarf"]
  },
  "Slowbro-Mega": {
    ability: "Shell Armor",
    nature: "Relaxed",
    teraType: "Water",
    sps: {
      hp: 31,
      atk: 0,
      def: 3,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Ice Beam", "Body Press", "Skill Swap", "Trick Room"],
    items: ["Slowbronite"]
  },
  Magnemite: {
    ability: "Sturdy",
    nature: "Modest",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 0,
      def: 5,
      spa: 30,
      spd: 0,
      spe: 30
    },
    moves: ["Thunderbolt", "Flash Cannon", "Tera Blast", "Volt Switch"],
    items: ["Choice Scarf", "Eviolite"]
  },
  Magneton: {
    ability: "Analytic",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 23,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 11
    },
    moves: ["Thunderbolt", "Flash Cannon", "Volt Switch", "Tera Blast"],
    items: ["Eviolite"]
  },
  "Farfetch’d": {
    ability: "Keen Eye",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Acrobatics", "Brave Bird", "Swords Dance", "Protect"],
    items: ["Leftovers"]
  },
  "Farfetch’d-Galar": {
    ability: "Steadfast",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brave Bird", "Revenge", "Last Resort", "Protect"],
    items: ["Eviolite"]
  },
  Doduo: {
    ability: "Early Bird",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Brave Bird", "Tera Blast", "Quick Attack", "Protect"],
    items: ["Life Orb", "Heavy-Duty Boots", "Eviolite", "Oran Berry"]
  },
  Dodrio: {
    ability: "Tangled Feet",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Brave Bird", "Low Kick", "Quick Attack"],
    items: ["Heavy-Duty Boots"]
  },
  Seel: {
    ability: "Thick Fat",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flip Turn", "Aqua Jet", "Fake Out", "Triple Axel"],
    items: ["Eviolite"]
  },
  Dewgong: {
    ability: "Thick Fat",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 4,
      spd: 2,
      spe: 27
    },
    moves: ["Flip Turn", "Knock Off", "Encore", "Blizzard"],
    items: ["Heavy-Duty Boots"]
  },
  Grimer: {
    ability: "Sticky Hold",
    nature: "Adamant",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Gunk Shot", "Fire Punch", "Shadow Sneak", "Memento"],
    items: ["Eviolite", "Eject Button"]
  },
  "Grimer-Alola": {
    ability: "Poison Touch",
    nature: "Brave",
    teraType: "Flying",
    sps: {
      hp: 1,
      atk: 25,
      def: 25,
      spa: 0,
      spd: 15,
      spe: 0
    },
    moves: ["Gunk Shot", "Drain Punch", "Knock Off", "Shadow Sneak"],
    items: ["Eviolite"]
  },
  Muk: {
    ability: "Sticky Hold",
    nature: "Impish",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Poison Jab", "Knock Off", "Rest", "Sleep Talk"],
    items: ["Heavy-Duty Boots"]
  },
  "Muk-Alola": {
    ability: "Power of Alchemy",
    nature: "Impish",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 25,
      spa: 0,
      spd: 8,
      spe: 0
    },
    moves: ["Knock Off", "Protect", "Minimize", "Toxic"],
    items: ["Leftovers"]
  },
  Shellder: {
    ability: "Skill Link",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Liquidation", "Rock Blast", "Icicle Spear", "Shell Smash"],
    items: ["Eviolite"]
  },
  Cloyster: {
    ability: "Skill Link",
    nature: "Adamant",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Shell Smash", "Icicle Spear", "Drill Run", "Tera Blast"],
    items: ["White Herb"]
  },
  Gastly: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Shadow Ball", "Dark Pulse", "Haze", "Destiny Bond"],
    items: ["Focus Sash"]
  },
  Haunter: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Shadow Ball", "Sludge Bomb", "Psychic", "Trick"],
    items: ["Choice Scarf"]
  },
  Gengar: {
    ability: "Cursed Body",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Sludge Bomb", "Shadow Ball", "Perish Song", "Protect"],
    items: ["Gengarite"]
  },
  "Gengar-Mega": {
    ability: "Shadow Tag",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Sludge Bomb", "Shadow Ball", "Perish Song", "Protect"],
    items: ["Gengarite"]
  },
  Onix: {
    ability: "Rock Head",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Head Smash", "Meteor Beam", "Earthquake", "Protect"],
    items: ["Eviolite"]
  },
  Drowzee: {
    ability: "Insomnia",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 10,
      spa: 32,
      spd: 0,
      spe: 23
    },
    moves: ["Psychic", "Draining Kiss", "Trailblaze", "Nasty Plot"],
    items: ["Eviolite"]
  },
  Hypno: {
    ability: "Inner Focus",
    nature: "Bold",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Foul Play", "Trick Room", "Endeavor", "Disable"],
    items: ["Mental Herb", "Focus Sash", "Iapapa Berry", "Sitrus Berry", "Colbur Berry", "Aguav Berry", "Flame Orb"]
  },
  Krabby: {
    ability: "Hyper Cutter",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Brick Break", "Crabhammer", "Protect"],
    items: ["Eviolite"]
  },
  Kingler: {
    ability: "Hyper Cutter",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Brick Break", "Brutal Swing", "Protect"],
    items: ["Leftovers"]
  },
  Voltorb: {
    ability: "Static",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Thunderbolt", "Tera Blast", "Volt Switch", "Taunt"],
    items: ["Life Orb", "Wise Glasses", "Eviolite"]
  },
  "Voltorb-Hisui": {
    ability: "Static",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 6,
      atk: 0,
      def: 5,
      spa: 30,
      spd: 0,
      spe: 25
    },
    moves: ["Thunderbolt", "Tera Blast", "Giga Drain", "Volt Switch"],
    items: ["Eviolite"]
  },
  Electrode: {
    ability: "Soundproof",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Explosion", "Thunderbolt", "Tera Blast", "Volt Switch"],
    items: ["Heavy-Duty Boots", "Choice Scarf", "Choice Specs"]
  },
  "Electrode-Hisui": {
    ability: "Static",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 0,
      def: 8,
      spa: 30,
      spd: 1,
      spe: 26
    },
    moves: ["Taunt", "Electroweb", "Protect", "Leaf Storm"],
    items: ["Magnet"]
  },
  Exeggcute: {
    ability: "Chlorophyll",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Solar Beam", "Psychic", "Tera Blast", "Sleep Powder"],
    items: ["Life Orb"]
  },
  Exeggutor: {
    ability: "Chlorophyll",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Expanding Force", "Sleep Powder", "Trick Room", "Energy Ball"],
    items: ["Focus Sash"]
  },
  "Exeggutor-Alola": {
    ability: "Harvest",
    nature: "Quiet",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 13,
      spa: 5,
      spd: 15,
      spe: 0
    },
    moves: ["Trick Room", "Draco Meteor", "Sleep Powder", "Leaf Storm"],
    items: ["Sitrus Berry"]
  },
  Cubone: {
    ability: "Rock Head",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Earthquake", "Dig", "Protect"],
    items: ["Eviolite"]
  },
  Marowak: {
    ability: "Rock Head",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Earthquake", "Dig", "Protect"],
    items: ["Leftovers"]
  },
  "Marowak-Alola": {
    ability: "Cursed Body",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Bone Club", "Flare Blitz", "Protect"],
    items: ["Leftovers"]
  },
  Hitmonlee: {
    ability: "Unburden",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Close Combat", "Knock Off", "Poison Jab"],
    items: ["Grassy Seed"]
  },
  Hitmonchan: {
    ability: "Iron Fist",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 3,
      def: 0,
      spa: 0,
      spd: 31,
      spe: 0
    },
    moves: ["Drain Punch", "Knock Off", "Mach Punch", "Rapid Spin"],
    items: ["Heavy-Duty Boots"]
  },
  Lickitung: {
    ability: "Own Tempo",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Belch", "Blizzard", "Hyper Beam", "Protect"],
    items: ["Eviolite"]
  },
  Koffing: {
    ability: "Neutralizing Gas",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Sludge Bomb", "Thunderbolt", "Will-O-Wisp", "Pain Split"],
    items: ["Eviolite"]
  },
  Weezing: {
    ability: "Neutralizing Gas",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 1,
      spd: 30,
      spe: 1
    },
    moves: ["Sludge Bomb", "Protect", "Taunt", "Will-O-Wisp"],
    items: ["Covert Cloak", "Mental Herb", "Sitrus Berry", "Choice Scarf"]
  },
  "Weezing-Galar": {
    ability: "Neutralizing Gas",
    nature: "Bold",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 1,
      spd: 29,
      spe: 2
    },
    moves: ["Protect", "Poison Gas", "Toxic Spikes", "Taunt"],
    items: ["Sitrus Berry", "Covert Cloak", "Wide Lens", "Safety Goggles"]
  },
  Rhyhorn: {
    ability: "Lightning Rod",
    nature: "Adamant",
    teraType: "Flying",
    sps: {
      hp: 1,
      atk: 30,
      def: 0,
      spa: 0,
      spd: 15,
      spe: 20
    },
    moves: ["Earthquake", "Rock Blast", "Rock Polish", "Swords Dance"],
    items: ["Eviolite"]
  },
  Rhydon: {
    ability: "Lightning Rod",
    nature: "Adamant",
    teraType: "Fairy",
    sps: {
      hp: 31,
      atk: 1,
      def: 2,
      spa: 0,
      spd: 31,
      spe: 1
    },
    moves: ["High Horsepower", "Rock Slide", "Protect", "Swords Dance"],
    items: ["Eviolite"]
  },
  Chansey: {
    ability: "Natural Cure",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Stealth Rock", "Seismic Toss", "Soft-Boiled", "Thunder Wave"],
    items: ["Eviolite"]
  },
  Tangela: {
    ability: "Chlorophyll",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Ancient Power", "Confusion", "Protect"],
    items: ["Eviolite"]
  },
  Kangaskhan: {
    ability: "Scrappy",
    nature: "Brave",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Last Resort", "Double-Edge", "Sucker Punch", "Fake Out"],
    items: ["Silk Scarf", "Life Orb", "Assault Vest"]
  },
  "Kangaskhan-Mega": {
    ability: "Parental Bond",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Double-Edge", "Hammer Arm", "Sucker Punch", "Fake Out"],
    items: ["Kangaskhanite"]
  },
  Horsea: {
    ability: "Swift Swim",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Ice Beam", "Surf", "Dragon Pulse", "Flash Cannon"],
    items: ["Scope Lens", "Choice Specs", "Eviolite", "Focus Sash", "Life Orb", "Mystic Water"]
  },
  Seadra: {
    ability: "Sniper",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Ice Beam", "Surf", "Focus Energy", "Agility"],
    items: ["Scope Lens", "Eviolite"]
  },
  Goldeen: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Tail", "Body Slam", "Bounce", "Protect"],
    items: ["Eviolite"]
  },
  Seaking: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Tail", "Body Slam", "Bounce", "Protect"],
    items: ["Leftovers"]
  },
  Staryu: {
    ability: "Illuminate",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Bubble Beam", "Hydro Pump", "Protect"],
    items: ["Eviolite"]
  },
  Starmie: {
    ability: "Natural Cure",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Liquidation", "Ice Spinner", "Bulk Up", "Protect"],
    items: ["Starminite"]
  },
  "Starmie-Mega": {
    ability: "Huge Power",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Liquidation", "Ice Spinner", "Bulk Up", "Protect"],
    items: ["Starminite"]
  },
  "Mr. Mime": {
    ability: "Soundproof",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Fake Out", "Ally Switch", "Protect"],
    items: ["Focus Sash", "Sitrus Berry", "Rocky Helmet", "Bright Powder", "Kasib Berry", "Leftovers"]
  },
  "Mr. Mime-Galar": {
    ability: "Vital Spirit",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Confusion", "Dazzling Gleam", "Future Sight", "Protect"],
    items: ["Eviolite"]
  },
  Scyther: {
    ability: "Technician",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 16,
      atk: 12,
      def: 2,
      spa: 0,
      spd: 4,
      spe: 32
    },
    moves: ["Close Combat", "U-turn", "Dual Wingbeat", "Protect"],
    items: ["Eviolite"]
  },
  Jynx: {
    ability: "Oblivious",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Confusion", "Draining Kiss", "Protect"],
    items: ["Leftovers"]
  },
  Electabuzz: {
    ability: "Vital Spirit",
    nature: "Bold",
    teraType: "Ghost",
    sps: {
      hp: 31,
      atk: 0,
      def: 25,
      spa: 1,
      spd: 1,
      spe: 8
    },
    moves: ["Electroweb", "Follow Me", "Protect", "Taunt"],
    items: ["Eviolite"]
  },
  Magmar: {
    ability: "Vital Spirit",
    nature: "Bold",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 0,
      def: 31,
      spa: 0,
      spd: 3,
      spe: 0
    },
    moves: ["Burning Jealousy", "Clear Smog", "Follow Me", "Protect"],
    items: ["Eviolite"]
  },
  Pinsir: {
    ability: "Hyper Cutter",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Close Combat", "Feint", "Protect"],
    items: ["Pinsirite"]
  },
  "Pinsir-Mega": {
    ability: "Aerilate",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Close Combat", "Feint", "Protect"],
    items: ["Pinsirite"]
  },
  Tauros: {
    ability: "Sheer Force",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Body Slam", "Close Combat", "Throat Chop", "Substitute"],
    items: ["Leftovers"]
  },
  "Tauros-Paldea-Aqua": {
    ability: "Intimidate",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "High Horsepower", "Raging Bull", "Rock Slide"],
    items: ["Assault Vest", "Mirror Herb", "White Herb", "Wacan Berry", "Expert Belt", "Life Orb", "Mystic Water"]
  },
  "Tauros-Paldea-Blaze": {
    ability: "Intimidate",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Raging Bull", "Close Combat", "Lash Out", "Protect"],
    items: ["White Herb"]
  },
  "Tauros-Paldea-Combat": {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Close Combat", "Raging Bull", "Stone Edge", "Throat Chop"],
    items: ["Sitrus Berry"]
  },
  Magikarp: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flail"],
    items: ["Eviolite", "Assault Vest", "Choice Scarf", "Focus Sash", "Heavy-Duty Boots"]
  },
  Gyarados: {
    ability: "Intimidate",
    nature: "Careful",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 15,
      def: 3,
      spa: 0,
      spd: 4,
      spe: 12
    },
    moves: ["Waterfall", "Helping Hand", "Taunt", "Thunder Wave"],
    items: ["Sitrus Berry", "Leftovers", "Assault Vest", "Wacan Berry"]
  },
  "Gyarados-Mega": {
    ability: "Mold Breaker",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Crunch", "Waterfall", "Dragon Dance", "Protect"],
    items: ["Gyaradosite"]
  },
  Lapras: {
    ability: "Water Absorb",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 1,
      spd: 32,
      spe: 0
    },
    moves: ["Muddy Water", "Freeze-Dry", "Protect", "Perish Song"],
    items: [
      "Leftovers",
      "Safety Goggles",
      "Sitrus Berry",
      "Expert Belt",
      "Assault Vest",
      "Throat Spray",
      "Rocky Helmet",
      "Covert Cloak",
      "Utility Umbrella",
      "Aguav Berry",
      "Wide Lens",
      "Mental Herb",
      "Mago Berry",
      "Weakness Policy",
      "Light Clay",
      "Chesto Berry"
    ]
  },
  Ditto: {
    ability: "Imposter",
    nature: "Brave",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Transform"],
    items: ["Focus Sash"]
  },
  Eevee: {
    ability: "Adaptability",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Double-Edge", "Bite", "Quick Attack", "Double Kick"],
    items: ["Choice Band", "Eviolite"]
  },
  Vaporeon: {
    ability: "Water Absorb",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Stored Power", "Acid Armor", "Baton Pass", "Calm Mind"],
    items: ["Leftovers", "Wide Lens", "Mystic Water"]
  },
  Jolteon: {
    ability: "Volt Absorb",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Discharge", "Electroweb", "Detect", "Light Screen"],
    items: ["Focus Sash", "Flame Orb", "Life Orb", "Magnet", "Choice Specs"]
  },
  Flareon: {
    teraType: "Fire",
    ability: "Guts",
    items: ["Sitrus Berry"],
    nature: "Serious",
    sps: {
      hp: 32,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Flare Blitz", "Facade", "Protect", "Copycat"]
  },
  Porygon: {
    ability: "Trace",
    nature: "Brave",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 1,
      spd: 0,
      spe: 0
    },
    moves: ["Double-Edge", "Shadow Ball", "Recover", "Agility"],
    items: ["Eviolite", "Lum Berry"]
  },
  Omanyte: {
    ability: "Swift Swim",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Aurora Beam", "Blizzard", "Protect"],
    items: ["Eviolite"]
  },
  Omastar: {
    ability: "Swift Swim",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Blizzard", "Brine", "Protect"],
    items: ["Leftovers"]
  },
  Kabuto: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Aqua Jet", "Body Slam", "Protect"],
    items: ["Eviolite"]
  },
  Kabutops: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Aqua Jet", "Stone Edge", "Protect"],
    items: ["Leftovers"]
  },
  Aerodactyl: {
    ability: "Unnerve",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Rock Slide", "Dual Wingbeat", "Protect", "Tailwind"],
    items: ["Focus Sash", "Quick Claw", "Yache Berry"]
  },
  "Aerodactyl-Mega": {
    ability: "Tough Claws",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Rock Slide", "Dual Wingbeat", "Protect", "Tailwind"],
    items: ["Aerodactylite"]
  },
  Snorlax: {
    ability: "Thick Fat",
    nature: "Relaxed",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Smack Down", "Fissure", "Protect", "Stockpile"],
    items: ["Leftovers", "Assault Vest", "Sitrus Berry"]
  },
  Articuno: {
    ability: "Snow Cloak",
    nature: "Modest",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 0,
      def: 6,
      spa: 25,
      spd: 1,
      spe: 2
    },
    moves: ["Blizzard", "Ice Beam", "Freeze-Dry", "Sheer Cold"],
    items: ["Choice Specs"]
  },
  "Articuno-Galar": {
    ability: "Competitive",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Calm Mind", "Recover", "Hurricane", "Freezing Glare"],
    items: ["Leftovers"]
  },
  Zapdos: {
    ability: "Static",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 31,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Hurricane", "Volt Switch", "Thunder Wave", "Roost"],
    items: ["Heavy-Duty Boots"]
  },
  "Zapdos-Galar": {
    ability: "Defiant",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 8,
      atk: 26,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 30
    },
    moves: ["Brave Bird", "Close Combat", "Dual Wingbeat", "Coaching"],
    items: ["Choice Scarf", "Safety Goggles"]
  },
  Moltres: {
    ability: "Flame Body",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 31,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Flamethrower", "Will-O-Wisp", "Roar", "Roost"],
    items: ["Heavy-Duty Boots"]
  },
  "Moltres-Galar": {
    ability: "Berserk",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 31,
      atk: 0,
      def: 20,
      spa: 11,
      spd: 1,
      spe: 3
    },
    moves: ["Fiery Wrath", "Air Slash", "Snarl", "Protect"],
    items: ["Sitrus Berry", "Choice Specs", "Covert Cloak", "Leftovers"]
  },
  Dratini: {
    ability: "Shed Skin",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 4,
      atk: 31,
      def: 10,
      spa: 0,
      spd: 5,
      spe: 16
    },
    moves: ["Outrage", "Extreme Speed", "Waterfall", "Dragon Dance"],
    items: ["Eviolite"]
  },
  Dragonair: {
    ability: "Shed Skin",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 20,
      atk: 32,
      def: 10,
      spa: 0,
      spd: 4,
      spe: 0
    },
    moves: ["Outrage", "Extreme Speed", "Iron Head", "Dragon Dance"],
    items: ["Eviolite"]
  },
  Dragonite: {
    ability: "Inner Focus",
    nature: "Adamant",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Outrage", "Extreme Speed", "Stomping Tantrum", "Aerial Ace"],
    items: ["Choice Band", "Life Orb", "Assault Vest", "Lum Berry", "Leftovers", "Sitrus Berry", "Weakness Policy", "Choice Scarf", "Mental Herb"]
  },
  "Dragonite-Mega": {
    ability: "Multiscale",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Heat Wave", "Dragon Pulse", "Protect", "Tailwind"],
    items: ["Dragoninite"]
  },
  Mewtwo: {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Nasty Plot", "Psystrike", "Grass Knot", "Taunt"],
    items: ["Heavy-Duty Boots"]
  },
  "Mewtwo-Mega-X": {
    ability: "Steadfast",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Zen Headbutt", "Ice Punch", "Bulk Up", "Protect"],
    items: ["Mewtwonite X"]
  },
  "Mewtwo-Mega-Y": {
    ability: "Insomnia",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Nasty Plot", "Psystrike", "Grass Knot", "Taunt"],
    items: ["Mewtwonite Y"]
  },
  Mew: {
    ability: "Synchronize",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 2,
      def: 12,
      spa: 0,
      spd: 0,
      spe: 20
    },
    moves: ["Spikes", "Stealth Rock", "Will-O-Wisp", "Taunt"],
    items: ["Red Card"]
  },
  Chikorita: {
    ability: "Overgrow",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Leaf Storm", "Encore", "Light Screen", "Counter"],
    items: ["Focus Sash"]
  },
  Bayleef: {
    ability: "Overgrow",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Body Slam", "Substitute", "Leech Seed", "Swords Dance"],
    items: ["Eviolite"]
  },
  Meganium: {
    ability: "Leaf Guard",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Solar Beam", "Dazzling Gleam", "Weather Ball", "Protect"],
    items: ["Meganiumite"]
  },
  "Meganium-Mega": {
    ability: "Mega Sol",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Solar Beam", "Dazzling Gleam", "Weather Ball", "Protect"],
    items: ["Meganiumite"]
  },
  Cyndaquil: {
    ability: "Flash Fire",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 11,
      atk: 0,
      def: 0,
      spa: 25,
      spd: 0,
      spe: 30
    },
    moves: ["Eruption", "Fire Blast", "Extrasensory", "Tera Blast"],
    items: ["Choice Scarf", "Choice Specs"]
  },
  Quilava: {
    ability: "Blaze",
    nature: "Modest",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 0,
      def: 12,
      spa: 32,
      spd: 5,
      spe: 16
    },
    moves: ["Flamethrower", "Heat Wave", "Overheat", "Protect"],
    items: ["Eviolite"]
  },
  Typhlosion: {
    ability: "Flash Fire",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Eruption", "Rock Tomb", "Flamethrower", "Protect"],
    items: ["Charcoal"]
  },
  "Typhlosion-Hisui": {
    ability: "Blaze",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Eruption", "Overheat", "Heat Wave", "Shadow Ball"],
    items: ["Choice Specs", "Choice Scarf", "Charcoal"]
  },
  Totodile: {
    ability: "Sheer Force",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Liquidation", "Ice Punch", "Dragon Dance", "Protect"],
    items: ["Life Orb"]
  },
  Croconaw: {
    ability: "Sheer Force",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Liquidation", "Crunch", "Rock Slide", "Dragon Dance"],
    items: ["Life Orb", "Eviolite"]
  },
  Feraligatr: {
    ability: "Torrent",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Double-Edge", "Liquidation", "Protect", "Dragon Dance"],
    items: ["Feraligite"]
  },
  "Feraligatr-Mega": {
    ability: "Dragonize",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Double-Edge", "Liquidation", "Protect", "Dragon Dance"],
    items: ["Feraligite"]
  },
  Sentret: {
    ability: "Frisk",
    nature: "Quiet",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Endeavor", "Follow Me", "Endure", "Knock Off"],
    items: ["Focus Sash"]
  },
  Furret: {
    ability: "Frisk",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Body Slam", "Knock Off", "Tidy Up", "Endeavor"],
    items: ["Heavy-Duty Boots", "Focus Sash"]
  },
  Hoothoot: {
    ability: "Tinted Lens",
    nature: "Modest",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Hyper Voice", "Psychic", "Air Slash", "Defog"],
    items: ["Eviolite", "Heavy-Duty Boots", "Assault Vest", "Throat Spray", "Aguav Berry"]
  },
  Noctowl: {
    ability: "Tinted Lens",
    nature: "Modest",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Hurricane", "Moonblast", "Heat Wave", "Hyper Voice"],
    items: ["Choice Specs", "Leftovers"]
  },
  Ledyba: {
    ability: "Swarm",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Bug Buzz", "Giga Drain", "Protect"],
    items: ["Eviolite"]
  },
  Ledian: {
    ability: "Swarm",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Bug Buzz", "Focus Blast", "Protect"],
    items: ["Leftovers"]
  },
  Spinarak: {
    ability: "Insomnia",
    nature: "Careful",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Foul Play", "Leech Life", "Knock Off", "Shadow Sneak"],
    items: ["Eviolite", "Focus Sash"]
  },
  Ariados: {
    ability: "Insomnia",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Shadow Sneak", "Rage Powder", "First Impression", "Poison Jab"],
    items: ["Silver Powder"]
  },
  Crobat: {
    ability: "Inner Focus",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Sky Attack", "Brave Bird", "Protect"],
    items: ["Leftovers"]
  },
  Chinchou: {
    ability: "Volt Absorb",
    nature: "Timid",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Hydro Pump", "Ice Beam", "Thunderbolt", "Volt Switch"],
    items: ["Eviolite", "Choice Scarf"]
  },
  Lanturn: {
    ability: "Volt Absorb",
    nature: "Calm",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Volt Switch", "Scald", "Rest", "Sleep Talk"],
    items: ["Heavy-Duty Boots"]
  },
  Pichu: {
    ability: "Lightning Rod",
    nature: "Hardy",
    teraType: "Electric",
    sps: {
      hp: 6,
      atk: 0,
      def: 30,
      spa: 0,
      spd: 30,
      spe: 0
    },
    moves: ["Surf", "Thunderbolt", "Play Rough", "Fake Out"],
    items: ["Eviolite", "Leftovers", "Life Orb", "Light Ball", "Focus Sash", "Heavy-Duty Boots", "Choice Specs", "Quick Claw", "Choice Band", "Rocky Helmet"]
  },
  Cleffa: {
    ability: "Magic Guard",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Alluring Voice", "Draining Kiss", "Calm Mind", "Sunny Day"],
    items: ["Eviolite", "Leftovers", "Life Orb", "Light Clay", "Choice Specs", "Heavy-Duty Boots", "Focus Sash"]
  },
  Igglybuff: {
    ability: "Cute Charm",
    nature: "Calm",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Draining Kiss", "Wish", "Thunder Wave", "Protect"],
    items: ["Eviolite", "Life Orb", "Leftovers", "Focus Sash", "Heat Rock", "Heavy-Duty Boots"]
  },
  Togepi: {
    ability: "Hustle",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Dazzling Gleam", "Draining Kiss", "Protect"],
    items: ["Eviolite"]
  },
  Togetic: {
    ability: "Hustle",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Dazzling Gleam", "Draining Kiss", "Protect"],
    items: ["Eviolite"]
  },
  Natu: {
    ability: "Synchronize",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Dazzling Gleam", "Dream Eater", "Protect"],
    items: ["Eviolite"]
  },
  Xatu: {
    ability: "Synchronize",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Dazzling Gleam", "Dream Eater", "Protect"],
    items: ["Leftovers"]
  },
  Mareep: {
    ability: "Illuminate",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 31,
      atk: 0,
      def: 0,
      spa: 0,
      spd: 25,
      spe: 10
    },
    moves: ["Discharge", "Cotton Guard", "Thunder", "Protect"],
    items: ["Eviolite"]
  },
  Flaaffy: {
    ability: "Static",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 32,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Thunderbolt", "Dazzling Gleam", "Cotton Guard", "Thunder Wave"],
    items: ["Eviolite"]
  },
  Ampharos: {
    ability: "Static",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Thunderbolt", "Protect", "Meteor Beam", "Dazzling Gleam"],
    items: ["Ampharosite"]
  },
  "Ampharos-Mega": {
    ability: "Mold Breaker",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Thunderbolt", "Protect", "Meteor Beam", "Dazzling Gleam"],
    items: ["Ampharosite"]
  },
  Bellossom: {
    ability: "Chlorophyll",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Quiver Dance", "Strength Sap", "Giga Drain", "Sludge Bomb"],
    items: ["Heavy-Duty Boots"]
  },
  Marill: {
    ability: "Sap Sipper",
    nature: "Calm",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 5,
      spa: 0,
      spd: 28,
      spe: 0
    },
    moves: ["Whirlpool", "Perish Song", "Protect", "Charm"],
    items: ["Eviolite"]
  },
  Azumarill: {
    ability: "Huge Power",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Play Rough", "Aqua Jet", "Belly Drum", "Protect"],
    items: ["Sitrus Berry", "Life Orb", "Mystic Water", "Assault Vest", "White Herb"]
  },
  Sudowoodo: {
    ability: "Sturdy",
    nature: "Impish",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 32,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Head Smash", "Earthquake", "Stealth Rock", "Spikes"],
    items: ["Custap Berry", "Assault Vest"]
  },
  Politoed: {
    ability: "Drizzle",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 31,
      atk: 0,
      def: 23,
      spa: 0,
      spd: 12,
      spe: 0
    },
    moves: ["Ice Beam", "Weather Ball", "Haze", "Protect"],
    items: ["Sitrus Berry", "Mystic Water", "Leftovers", "Life Orb", "Damp Rock", "Choice Specs"]
  },
  Hoppip: {
    ability: "Chlorophyll",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 14,
      atk: 0,
      def: 13,
      spa: 0,
      spd: 13,
      spe: 26
    },
    moves: ["Leech Seed", "Strength Sap", "Sleep Powder", "Cotton Guard"],
    items: ["Yache Berry", "Eviolite", "Leftovers", "Clear Amulet", "Choice Specs", "Black Sludge", "Loaded Dice"]
  },
  Skiploom: {
    ability: "Chlorophyll",
    nature: "Calm",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Seed Bomb", "Leech Seed", "Sleep Powder", "Protect"],
    items: ["Eviolite"]
  },
  Jumpluff: {
    ability: "Chlorophyll",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 26,
      atk: 0,
      def: 0,
      spa: 0,
      spd: 26,
      spe: 14
    },
    moves: ["Pollen Puff", "Tailwind", "Sleep Powder", "Encore"],
    items: ["Covert Cloak"]
  },
  Aipom: {
    ability: "Skill Link",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Fake Out", "U-turn", "Knock Off", "Foul Play"],
    items: ["Eviolite"]
  },
  Sunkern: {
    ability: "Solar Power",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 25,
      spd: 15,
      spe: 25
    },
    moves: ["Solar Beam", "Earth Power", "Giga Drain", "Weather Ball"],
    items: ["Choice Scarf", "Focus Sash", "Red Card", "Eviolite"]
  },
  Sunflora: {
    ability: "Solar Power",
    nature: "Quiet",
    teraType: "Fire",
    sps: {
      hp: 20,
      atk: 0,
      def: 15,
      spa: 31,
      spd: 0,
      spe: 0
    },
    moves: ["Earth Power", "Energy Ball", "Dazzling Gleam", "Weather Ball"],
    items: ["Choice Specs", "Life Orb", "Iron Ball", "Miracle Seed"]
  },
  Yanma: {
    ability: "Speed Boost",
    nature: "Modest",
    teraType: "Ground",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Bug Buzz", "Tera Blast", "Air Slash", "Protect"],
    items: ["Throat Spray", "Heavy-Duty Boots"]
  },
  Wooper: {
    ability: "Unaware",
    nature: "Calm",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Ice Beam", "Recover", "Yawn", "Spikes"],
    items: ["Eviolite"]
  },
  "Wooper-Paldea": {
    ability: "Water Absorb",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 6,
      atk: 0,
      def: 30,
      spa: 0,
      spd: 30,
      spe: 0
    },
    moves: ["Earthquake", "Recover", "Spikes", "Toxic"],
    items: ["Eviolite"]
  },
  Quagsire: {
    ability: "Unaware",
    nature: "Impish",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 2,
      def: 29,
      spa: 0,
      spd: 3,
      spe: 0
    },
    moves: ["Stealth Rock", "Earthquake", "Recover", "Toxic"],
    items: ["Heavy-Duty Boots"]
  },
  Espeon: {
    ability: "Magic Bounce",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Expanding Force", "Protect", "Shadow Ball", "Power Gem"],
    items: ["Leftovers"]
  },
  Umbreon: {
    ability: "Inner Focus",
    nature: "Impish",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Foul Play", "Snarl", "Helping Hand", "Moonlight"],
    items: ["Leftovers", "Sitrus Berry", "Chople Berry", "Choice Scarf", "Black Glasses"]
  },
  Murkrow: {
    ability: "Prankster",
    nature: "Bold",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 18,
      spa: 0,
      spd: 15,
      spe: 0
    },
    moves: ["Foul Play", "Tailwind", "Haze", "Sunny Day"],
    items: ["Eviolite"]
  },
  Slowking: {
    ability: "Regenerator",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 0,
      def: 23,
      spa: 1,
      spd: 10,
      spe: 0
    },
    moves: ["Scald", "Psychic Noise", "Trick Room", "Chilly Reception"],
    items: ["Colbur Berry"]
  },
  "Slowking-Galar": {
    ability: "Regenerator",
    nature: "Sassy",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Psychic", "Sludge Bomb", "Chilly Reception", "Trick Room"],
    items: ["Leftovers", "Life Orb", "Sitrus Berry", "Grassy Seed", "Mental Herb"]
  },
  Misdreavus: {
    ability: "Levitate",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 1,
      spd: 0,
      spe: 0
    },
    moves: ["Hex", "Will-O-Wisp", "Trick Room", "Memento"],
    items: ["Eviolite"]
  },
  Unown: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hidden Power"],
    items: ["Leftovers"]
  },
  Wobbuffet: {
    ability: "Shadow Tag",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Mirror Coat", "Amnesia", "Charm", "Counter"],
    items: ["Leftovers"]
  },
  Girafarig: {
    ability: "Inner Focus",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Hyper Voice", "Thunderbolt", "Twin Beam", "Nasty Plot"],
    items: ["Eviolite"]
  },
  Pineco: {
    ability: "Sturdy",
    nature: "Impish",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Explosion", "Rapid Spin", "Spikes", "Counter"],
    items: ["Eviolite", "Custap Berry", "Iapapa Berry", "Loaded Dice", "Heavy-Duty Boots"]
  },
  Forretress: {
    ability: "Sturdy",
    nature: "Relaxed",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Spikes", "Body Press", "Rapid Spin", "Gyro Ball"],
    items: ["Leftovers"]
  },
  Dunsparce: {
    ability: "Serene Grace",
    nature: "Impish",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 28,
      spa: 0,
      spd: 4,
      spe: 1
    },
    moves: ["Body Slam", "Poison Jab", "Roost", "Stealth Rock"],
    items: ["Eviolite"]
  },
  Gligar: {
    ability: "Immunity",
    nature: "Impish",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Knock Off", "Stealth Rock", "Toxic"],
    items: ["Eviolite"]
  },
  Steelix: {
    ability: "Rock Head",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Earthquake", "Heavy Slam", "Stone Edge", "Iron Head"],
    items: ["Steelixite"]
  },
  "Steelix-Mega": {
    ability: "Sand Force",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Earthquake", "Heavy Slam", "Stone Edge", "Iron Head"],
    items: ["Steelixite"]
  },
  Snubbull: {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Play Rough", "Psychic Fangs", "Thief", "Thunder Wave"],
    items: ["Eviolite"]
  },
  Granbull: {
    ability: "Intimidate",
    nature: "Impish",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 27,
      spa: 0,
      spd: 6,
      spe: 0
    },
    moves: ["Earthquake", "Play Rough", "Thunder Wave", "Roar"],
    items: ["Leftovers", "Expert Belt", "Choice Band", "Rocky Helmet", "Assault Vest"]
  },
  Qwilfish: {
    ability: "Poison Point",
    nature: "Impish",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 2,
      def: 30,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Spikes", "Barb Barrage", "Flip Turn", "Pain Split"],
    items: ["Leftovers", "Sitrus Berry"]
  },
  "Qwilfish-Hisui": {
    ability: "Swift Swim",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Crunch", "Gunk Shot", "Liquidation"],
    items: ["Eviolite"]
  },
  Scizor: {
    ability: "Technician",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Bug Bite", "Bullet Punch", "Dual Wingbeat", "Protect"],
    items: ["Life Orb", "Choice Band", "Assault Vest", "Silver Powder", "Metal Coat"]
  },
  "Scizor-Mega": {
    ability: "Technician",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Bug Bite", "Bullet Punch", "Protect", "Swords Dance"],
    items: ["Scizorite"]
  },
  Shuckle: {
    ability: "Sturdy",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid", "Earth Power", "Final Gambit", "Protect"],
    items: ["Leftovers"]
  },
  Heracross: {
    ability: "Guts",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Facade", "Knock Off", "Megahorn"],
    items: ["Heracronite"]
  },
  "Heracross-Mega": {
    ability: "Skill Link",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Facade", "Knock Off", "Megahorn"],
    items: ["Heracronite"]
  },
  Sneasel: {
    ability: "Inner Focus",
    nature: "Jolly",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Swords Dance", "Ice Shard", "Knock Off", "Icicle Crash"],
    items: ["Heavy-Duty Boots"]
  },
  "Sneasel-Hisui": {
    ability: "Inner Focus",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Close Combat", "Gunk Shot", "Throat Chop"],
    items: ["Eviolite"]
  },
  Teddiursa: {
    ability: "Quick Feet",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 6,
      atk: 25,
      def: 5,
      spa: 0,
      spd: 5,
      spe: 25
    },
    moves: ["Earthquake", "Crunch", "Facade", "Swords Dance"],
    items: ["Toxic Orb"]
  },
  Ursaring: {
    ability: "Guts",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 20,
      def: 12,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Earthquake", "Body Slam", "Ice Punch", "Swords Dance"],
    items: ["Eviolite"]
  },
  Slugma: {
    ability: "Weak Armor",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Mud Shot", "Stealth Rock", "Memento", "Protect"],
    items: ["Focus Sash", "Eviolite"]
  },
  Magcargo: {
    ability: "Flame Body",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 1,
      spd: 0,
      spe: 0
    },
    moves: ["Power Gem", "Lava Plume", "Recover", "Stealth Rock"],
    items: ["Heavy-Duty Boots", "Focus Sash", "Air Balloon"]
  },
  Swinub: {
    ability: "Oblivious",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 25,
      def: 15,
      spa: 0,
      spd: 25,
      spe: 0
    },
    moves: ["Earthquake", "Icicle Crash", "Ice Shard", "Stealth Rock"],
    items: ["Eviolite", "Focus Sash", "Choice Band", "Leftovers"]
  },
  Piloswine: {
    ability: "Thick Fat",
    nature: "Careful",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Earthquake", "Stealth Rock", "Rock Slide", "Protect"],
    items: ["Eviolite"]
  },
  Corsola: {
    ability: "Hustle",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Blizzard", "Brine", "Protect"],
    items: ["Leftovers"]
  },
  "Corsola-Galar": {
    ability: "Weak Armor",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Blizzard", "Brine", "Protect"],
    items: ["Eviolite"]
  },
  Remoraid: {
    ability: "Hustle",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid Spray", "Aurora Beam", "Blizzard", "Protect"],
    items: ["Eviolite"]
  },
  Octillery: {
    ability: "Suction Cups",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Aurora Beam", "Blizzard", "Brine", "Protect"],
    items: ["Leftovers"]
  },
  Delibird: {
    ability: "Vital Spirit",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Icy Wind", "Fake Out", "Endeavor", "Tailwind"],
    items: ["Focus Sash", "Choice Scarf", "Eject Button"]
  },
  Mantine: {
    ability: "Swift Swim",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Blizzard", "Brine", "Protect"],
    items: ["Leftovers"]
  },
  Skarmory: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brave Bird", "Drill Run", "Iron Head", "Protect"],
    items: ["Skarmorite"]
  },
  "Skarmory-Mega": {
    ability: "Stalwart",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brave Bird", "Drill Run", "Iron Head", "Protect"],
    items: ["Skarmorite"]
  },
  Houndour: {
    ability: "Flash Fire",
    nature: "Naive",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Fire Blast", "Dark Pulse", "Sucker Punch", "Flame Charge"],
    items: ["Life Orb", "Eviolite"]
  },
  Houndoom: {
    ability: "Flash Fire",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Nasty Plot", "Dark Pulse", "Fire Blast", "Sludge Bomb"],
    items: ["Houndoominite"]
  },
  "Houndoom-Mega": {
    ability: "Solar Power",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Nasty Plot", "Dark Pulse", "Fire Blast", "Sludge Bomb"],
    items: ["Houndoominite"]
  },
  Kingdra: {
    ability: "Swift Swim",
    nature: "Modest",
    teraType: "Stellar",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Draco Meteor", "Muddy Water", "Weather Ball", "Protect"],
    items: ["Life Orb"]
  },
  Phanpy: {
    ability: "Pickup",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Knock Off", "Ice Shard", "Stealth Rock"],
    items: ["Eviolite"]
  },
  Donphan: {
    ability: "Sturdy",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 13,
      def: 18,
      spa: 0,
      spd: 0,
      spe: 3
    },
    moves: ["Earthquake", "Knock Off", "Rapid Spin", "Ice Spinner"],
    items: ["Heavy-Duty Boots"]
  },
  Porygon2: {
    ability: "Download",
    nature: "Quiet",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 16,
      spa: 12,
      spd: 5,
      spe: 0
    },
    moves: ["Ice Beam", "Tera Blast", "Trick Room", "Recover"],
    items: ["Eviolite"]
  },
  Stantler: {
    ability: "Sap Sipper",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 24,
      spa: 0,
      spd: 9,
      spe: 0
    },
    moves: ["Shadow Ball", "Stored Power", "Role Play", "Psych Up"],
    items: ["Eviolite"]
  },
  Smeargle: {
    ability: "Moody",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 10,
      atk: 0,
      def: 25,
      spa: 0,
      spd: 0,
      spe: 31
    },
    moves: ["Fake Out", "Follow Me", "Spore", "Spiky Shield"],
    items: ["Focus Sash"]
  },
  Tyrogue: {
    ability: "Guts",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Facade", "Fake Out", "Bullet Punch", "Mach Punch"],
    items: ["Flame Orb", "Toxic Orb", "Eviolite"]
  },
  Hitmontop: {
    ability: "Intimidate",
    nature: "Careful",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Close Combat", "Fake Out", "Wide Guard", "Protect"],
    items: ["Leftovers"]
  },
  Smoochum: {
    ability: "Oblivious",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Confusion", "Draining Kiss", "Protect"],
    items: ["Eviolite"]
  },
  Elekid: {
    ability: "Vital Spirit",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Psychic", "Thunderbolt", "Ice Punch", "Volt Switch"],
    items: ["Eviolite", "Life Orb"]
  },
  Magby: {
    ability: "Vital Spirit",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 1,
      atk: 0,
      def: 8,
      spa: 25,
      spd: 0,
      spe: 32
    },
    moves: ["Fire Blast", "Psychic", "Protect", "Substitute"],
    items: ["Life Orb", "Oran Berry", "Eviolite"]
  },
  Miltank: {
    ability: "Thick Fat",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Press", "Body Slam", "Giga Impact", "Protect"],
    items: ["Leftovers"]
  },
  Blissey: {
    ability: "Natural Cure",
    nature: "Calm",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Seismic Toss", "Soft-Boiled", "Calm Mind", "Stealth Rock"],
    items: ["Heavy-Duty Boots"]
  },
  Raikou: {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Calm Mind", "Thunderbolt", "Scald", "Aura Sphere"],
    items: ["Leftovers"]
  },
  Entei: {
    ability: "Inner Focus",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 3,
      atk: 31,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Sacred Fire", "Extreme Speed", "Stomping Tantrum", "Protect"],
    items: ["Life Orb", "Choice Scarf"]
  },
  Suicune: {
    ability: "Pressure",
    nature: "Bold",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Calm Mind", "Scald", "Rest", "Sleep Talk"],
    items: ["Leftovers"]
  },
  Larvitar: {
    ability: "Guts",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 6,
      atk: 31,
      def: 5,
      spa: 0,
      spd: 0,
      spe: 24
    },
    moves: ["Earthquake", "Stone Edge", "Facade", "Dragon Dance"],
    items: ["Flame Orb"]
  },
  Pupitar: {
    ability: "Shed Skin",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Stone Edge", "Earthquake", "Dragon Dance", "Rest"],
    items: ["Eviolite"]
  },
  Tyranitar: {
    ability: "Sand Stream",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 18,
      atk: 16,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Ice Punch", "Rock Slide", "Knock Off", "Low Kick"],
    items: ["Assault Vest", "Chople Berry", "Choice Scarf", "Focus Sash", "Grassy Seed", "Life Orb", "Weakness Policy", "Choice Band"]
  },
  "Tyranitar-Mega": {
    ability: "Sand Stream",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 18,
      atk: 16,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Rock Slide", "Knock Off", "Dragon Dance", "Protect"],
    items: ["Tyranitarite"]
  },
  Lugia: {
    ability: "Multiscale",
    nature: "Calm",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Recover", "Whirlwind", "Aeroblast", "Whirlpool"],
    items: ["Heavy-Duty Boots"]
  },
  "Ho-Oh": {
    ability: "Regenerator",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 27,
      atk: 5,
      def: 24,
      spa: 0,
      spd: 1,
      spe: 9
    },
    moves: ["Brave Bird", "Sacred Fire", "Protect", "Tailwind"],
    items: ["Clear Amulet", "Leftovers", "Rocky Helmet"]
  },
  Celebi: {
    ability: "Natural Cure",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Aura Sphere", "Charge Beam", "Protect"],
    items: ["Leftovers"]
  },
  Treecko: {
    ability: "Unburden",
    nature: "Adamant",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Upper Hand", "Acrobatics", "Bullet Seed", "Swords Dance"],
    items: ["Grassy Seed"]
  },
  Grovyle: {
    ability: "Unburden",
    nature: "Naive",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Grass Pledge", "Quick Attack", "Endeavor", "Protect"],
    items: ["Focus Sash"]
  },
  Sceptile: {
    ability: "Overgrow",
    nature: "Timid",
    teraType: "Flying",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Earth Power", "Energy Ball", "Dragon Pulse", "Detect"],
    items: ["Sceptilite"]
  },
  "Sceptile-Mega": {
    ability: "Lightning Rod",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Earth Power", "Energy Ball", "Dragon Pulse", "Detect"],
    items: ["Sceptilite"]
  },
  Torchic: {
    ability: "Speed Boost",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Fire Blast", "Tera Blast", "Protect", "Will-O-Wisp"],
    items: ["Life Orb"]
  },
  Combusken: {
    ability: "Speed Boost",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 16,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 18
    },
    moves: ["Protect", "Swords Dance", "Close Combat", "Blaze Kick"],
    items: ["Eviolite"]
  },
  Blaziken: {
    ability: "Speed Boost",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Flare Blitz", "Rock Slide", "Detect"],
    items: ["Blazikenite"]
  },
  "Blaziken-Mega": {
    ability: "Speed Boost",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Flare Blitz", "Rock Slide", "Detect"],
    items: ["Blazikenite"]
  },
  Mudkip: {
    ability: "Torrent",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 25,
      def: 15,
      spa: 0,
      spd: 25,
      spe: 0
    },
    moves: ["Liquidation", "Waterfall", "Rock Slide", "Avalanche"],
    items: ["Choice Band", "Eviolite", "Leftovers", "Focus Sash", "Quick Claw", "Expert Belt", "Iapapa Berry"]
  },
  Marshtomp: {
    ability: "Damp",
    nature: "Careful",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 2,
      def: 22,
      spa: 0,
      spd: 10,
      spe: 0
    },
    moves: ["Earthquake", "Liquidation", "Stealth Rock", "Roar"],
    items: ["Eviolite"]
  },
  Swampert: {
    ability: "Torrent",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["High Horsepower", "Flip Turn", "Protect", "Yawn"],
    items: ["Sitrus Berry", "Leftovers", "Life Orb", "Choice Scarf", "White Herb", "Iron Ball"]
  },
  "Swampert-Mega": {
    ability: "Swift Swim",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Wave Crash", "High Horsepower", "Ice Punch", "Protect"],
    items: ["Swampertite"]
  },
  Poochyena: {
    ability: "Rattled",
    nature: "Hardy",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Foul Play", "Crunch", "Dark Pulse", "Protect"],
    items: ["Quick Claw", "Assault Vest", "Eviolite"]
  },
  Mightyena: {
    ability: "Moxie",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 32,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Play Rough", "Sucker Punch", "Ice Fang", "Howl"],
    items: ["Life Orb", "Black Glasses"]
  },
  Zigzagoon: {
    ability: "Pickup",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Charge Beam", "Hyper Voice", "Protect"],
    items: ["Eviolite"]
  },
  "Zigzagoon-Galar": {
    ability: "Pickup",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Grass Knot", "Hyper Voice", "Protect"],
    items: ["Eviolite"]
  },
  Linoone: {
    ability: "Pickup",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Covet", "Dig", "Protect"],
    items: ["Leftovers"]
  },
  "Linoone-Galar": {
    ability: "Pickup",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Giga Impact", "Hyper Beam", "Last Resort", "Protect"],
    items: ["Eviolite"]
  },
  Wurmple: {
    ability: "Shield Dust",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Bite", "Poison Sting", "Tackle", "String Shot"],
    items: ["Eviolite"]
  },
  Silcoon: {
    ability: "Shed Skin",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Tackle", "Poison Sting", "Harden", "Iron Defense"],
    items: ["Eviolite"]
  },
  Beautifly: {
    ability: "Swarm",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Air Cutter", "Bug Buzz", "Protect"],
    items: ["Leftovers"]
  },
  Cascoon: {
    ability: "Shed Skin",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Tackle", "Poison Sting", "Harden", "Iron Defense"],
    items: ["Eviolite"]
  },
  Dustox: {
    ability: "Shield Dust",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Buzz", "Confusion", "Sludge Bomb", "Protect"],
    items: ["Leftovers"]
  },
  Lotad: {
    ability: "Rain Dish",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 0,
      def: 15,
      spa: 27,
      spd: 14,
      spe: 9
    },
    moves: ["Ice Beam", "Energy Ball", "Chilling Water", "Rain Dance"],
    items: ["Damp Rock", "Eviolite", "Leftovers", "Life Orb", "Quick Claw", "Ability Shield"]
  },
  Lombre: {
    ability: "Rain Dish",
    nature: "Relaxed",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Knock Off", "Rain Dance", "Leech Seed", "Encore"],
    items: ["Eviolite"]
  },
  Ludicolo: {
    ability: "Swift Swim",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 8,
      atk: 0,
      def: 0,
      spa: 30,
      spd: 0,
      spe: 28
    },
    moves: ["Hydro Pump", "Muddy Water", "Tera Blast", "Grass Knot"],
    items: ["Choice Specs"]
  },
  Seedot: {
    ability: "Chlorophyll",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 15,
      def: 0,
      spa: 0,
      spd: 25,
      spe: 25
    },
    moves: ["Bullet Seed", "Leech Seed", "Nasty Plot", "Synthesis"],
    items: ["Loaded Dice", "Eviolite"]
  },
  Nuzleaf: {
    ability: "Chlorophyll",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Solar Blade", "Seed Bomb", "Knock Off", "Protect"],
    items: ["Eviolite"]
  },
  Shiftry: {
    ability: "Chlorophyll",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Solar Blade", "Knock Off", "Low Kick"],
    items: ["Life Orb"]
  },
  Taillow: {
    ability: "Guts",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Brave Bird", "Endeavor", "Protect"],
    items: ["Eviolite"]
  },
  Swellow: {
    ability: "Guts",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Brave Bird", "Endeavor", "Protect"],
    items: ["Leftovers"]
  },
  Wingull: {
    ability: "Hydration",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 1,
      atk: 0,
      def: 5,
      spa: 30,
      spd: 0,
      spe: 30
    },
    moves: ["Hurricane", "Surf", "Knock Off", "Protect"],
    items: ["Life Orb", "Eviolite"]
  },
  Pelipper: {
    ability: "Drizzle",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Weather Ball", "Protect", "Tailwind"],
    items: ["Focus Sash", "Sitrus Berry", "Damp Rock", "Choice Scarf"]
  },
  Ralts: {
    ability: "Trace",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 30,
      spa: 0,
      spd: 20,
      spe: 15
    },
    moves: ["Psychic", "Dazzling Gleam", "Teleport", "Thunder Wave"],
    items: ["Eviolite"]
  },
  Kirlia: {
    ability: "Trace",
    nature: "Sassy",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Trick Room", "Teleport", "Pain Split", "Memento"],
    items: ["Eviolite", "Focus Sash"]
  },
  Gardevoir: {
    ability: "Trace",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hyper Voice", "Expanding Force", "Calm Mind", "Protect"],
    items: ["Gardevoirite"]
  },
  "Gardevoir-Mega": {
    ability: "Pixilate",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hyper Voice", "Expanding Force", "Calm Mind", "Protect"],
    items: ["Gardevoirite"]
  },
  Surskit: {
    ability: "Swift Swim",
    nature: "Hardy",
    teraType: "Bug",
    sps: {
      hp: 4,
      atk: 0,
      def: 31,
      spa: 0,
      spd: 0,
      spe: 31
    },
    moves: ["Bug Bite", "Chilling Water", "Aqua Jet", "Sticky Web"],
    items: ["Focus Sash"]
  },
  Masquerain: {
    ability: "Intimidate",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Protect", "Tailwind", "Soak"],
    items: ["Focus Sash", "Covert Cloak", "Safety Goggles", "Sitrus Berry", "Rocky Helmet", "Eject Button", "Red Card", "Heavy-Duty Boots", "Choice Specs", "Aguav Berry", "Leftovers"]
  },
  Shroomish: {
    ability: "Poison Heal",
    nature: "Bold",
    teraType: "Grass",
    sps: {
      hp: 26,
      atk: 0,
      def: 25,
      spa: 15,
      spd: 0,
      spe: 0
    },
    moves: ["Giga Drain", "Spore", "Protect", "Leech Seed"],
    items: ["Toxic Orb", "Flame Orb", "Eviolite", "Big Root", "Focus Sash", "Quick Claw"]
  },
  Breloom: {
    ability: "Technician",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Spore", "Protect", "Bullet Seed", "Close Combat"],
    items: ["Focus Sash"]
  },
  Slakoth: {
    ability: "Truant",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Body Slam", "Brick Break", "Fire Punch", "Ice Punch"],
    items: ["Choice Band"]
  },
  Vigoroth: {
    ability: "Vital Spirit",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Earthquake", "Body Slam", "Bulk Up", "Protect"],
    items: ["Eviolite", "Life Orb"]
  },
  Slaking: {
    ability: "Truant",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 4,
      atk: 31,
      def: 1,
      spa: 0,
      spd: 2,
      spe: 28
    },
    moves: ["Double-Edge", "High Horsepower", "Protect", "Sucker Punch"],
    items: ["Life Orb"]
  },
  Nincada: {
    ability: "Compound Eyes",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Bug Bite", "Dig", "Protect"],
    items: ["Eviolite"]
  },
  Ninjask: {
    ability: "Speed Boost",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Acrobatics", "Aerial Ace", "Bug Bite", "Protect"],
    items: ["Leftovers"]
  },
  Shedinja: {
    ability: "Wonder Guard",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Bug Bite", "Dig", "Protect"],
    items: ["Leftovers"]
  },
  Whismur: {
    ability: "Soundproof",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Disarming Voice", "Echoed Voice", "Protect"],
    items: ["Eviolite"]
  },
  Loudred: {
    ability: "Soundproof",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Echoed Voice", "Fire Blast", "Protect"],
    items: ["Eviolite"]
  },
  Exploud: {
    ability: "Soundproof",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Boomburst", "Echoed Voice", "Protect"],
    items: ["Leftovers"]
  },
  Makuhita: {
    ability: "Guts",
    nature: "Brave",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Drain Punch", "Knock Off", "Bullet Punch", "Belly Drum"],
    items: ["Eviolite"]
  },
  Hariyama: {
    ability: "Guts",
    nature: "Brave",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 32,
      def: 12,
      spa: 0,
      spd: 21,
      spe: 0
    },
    moves: ["Fake Out", "Close Combat", "Knock Off", "Wide Guard"],
    items: ["Flame Orb"]
  },
  Azurill: {
    ability: "Huge Power",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Body Slam", "Waterfall", "Aqua Jet", "Belly Drum"],
    items: ["Oran Berry", "Choice Band", "Sitrus Berry"]
  },
  Nosepass: {
    ability: "Sturdy",
    nature: "Careful",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Stone Edge", "Body Press", "Thunder Wave"],
    items: ["Eviolite"]
  },
  Skitty: {
    ability: "Cute Charm",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Covet", "Double-Edge", "Last Resort", "Protect"],
    items: ["Eviolite"]
  },
  Delcatty: {
    ability: "Cute Charm",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Covet", "Facade", "Giga Impact", "Protect"],
    items: ["Leftovers"]
  },
  Sableye: {
    ability: "Prankster",
    nature: "Sassy",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 0,
      def: 9,
      spa: 0,
      spd: 25,
      spe: 0
    },
    moves: ["Light Screen", "Rain Dance", "Reflect", "Will-O-Wisp"],
    items: ["Light Clay", "Sitrus Berry", "Focus Sash", "Roseli Berry", "Mental Herb", "Wide Lens", "Eject Button", "Bright Powder"]
  },
  "Sableye-Mega": {
    ability: "Magic Bounce",
    nature: "Calm",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 0,
      def: 8,
      spa: 0,
      spd: 26,
      spe: 0
    },
    moves: ["Encore", "Disable", "Rain Dance", "Taunt"],
    items: ["Sablenite"]
  },
  Mawile: {
    ability: "Hyper Cutter",
    nature: "Brave",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Play Rough", "Iron Head", "Sucker Punch", "Protect"],
    items: ["Mawilite"]
  },
  "Mawile-Mega": {
    ability: "Huge Power",
    nature: "Brave",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Play Rough", "Iron Head", "Sucker Punch", "Protect"],
    items: ["Mawilite"]
  },
  Aron: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Head Smash", "Iron Tail", "Protect"],
    items: ["Eviolite"]
  },
  Lairon: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Head Smash", "Iron Tail", "Protect"],
    items: ["Eviolite"]
  },
  Aggron: {
    ability: "Sturdy",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Body Press", "Heavy Slam", "Iron Defense", "Protect"],
    items: ["Aggronite"]
  },
  "Aggron-Mega": {
    ability: "Filter",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Body Press", "Heavy Slam", "Iron Defense", "Protect"],
    items: ["Aggronite"]
  },
  Meditite: {
    ability: "Pure Power",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Close Combat", "Zen Headbutt", "Trailblaze", "Skill Swap"],
    items: ["Focus Sash"]
  },
  Medicham: {
    ability: "Pure Power",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Close Combat", "Zen Headbutt", "Fake Out", "Ice Punch"],
    items: ["Medichamite"]
  },
  "Medicham-Mega": {
    ability: "Pure Power",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Close Combat", "Zen Headbutt", "Fake Out", "Ice Punch"],
    items: ["Medichamite"]
  },
  Electrike: {
    ability: "Static",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Discharge", "Thunder", "Thunderbolt", "Protect"],
    items: ["Eviolite"]
  },
  Manectric: {
    ability: "Lightning Rod",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Volt Switch", "Snarl", "Protect"],
    items: ["Manectite"]
  },
  "Manectric-Mega": {
    ability: "Intimidate",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Volt Switch", "Snarl", "Protect"],
    items: ["Manectite"]
  },
  Plusle: {
    ability: "Lightning Rod",
    nature: "Timid",
    teraType: "Flying",
    sps: {
      hp: 1,
      atk: 0,
      def: 32,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Thunderbolt", "Alluring Voice", "Nasty Plot", "Encore"],
    items: ["Focus Sash", "Life Orb"]
  },
  Minun: {
    ability: "Volt Absorb",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Thunderbolt", "Encore", "Nasty Plot"],
    items: ["Heavy-Duty Boots", "Focus Sash", "Leftovers"]
  },
  Volbeat: {
    ability: "Prankster",
    nature: "Sassy",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Sunny Day", "Encore", "Moonlight", "U-turn"],
    items: ["Heat Rock"]
  },
  Illumise: {
    ability: "Prankster",
    nature: "Calm",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 7,
      spa: 0,
      spd: 26,
      spe: 0
    },
    moves: ["Tailwind", "Encore", "Rain Dance", "Sunny Day"],
    items: ["Covert Cloak"]
  },
  Roselia: {
    ability: "Natural Cure",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Dazzling Gleam", "Energy Ball", "Protect"],
    items: ["Eviolite"]
  },
  Gulpin: {
    ability: "Sticky Hold",
    nature: "Sassy",
    teraType: "Poison",
    sps: {
      hp: 16,
      atk: 0,
      def: 22,
      spa: 6,
      spd: 22,
      spe: 0
    },
    moves: ["Belch", "Thief", "Pain Split", "Stuff Cheeks"],
    items: ["Apicot Berry", "Eviolite", "Black Sludge", "Leftovers", "Petaya Berry"]
  },
  Swalot: {
    ability: "Sticky Hold",
    nature: "Impish",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Body Press", "Knock Off", "Acid Armor", "Encore"],
    items: ["Leftovers"]
  },
  Carvanha: {
    ability: "Rough Skin",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Jet", "Bite", "Liquidation", "Protect"],
    items: ["Eviolite"]
  },
  Sharpedo: {
    ability: "Rough Skin",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Crunch", "Earthquake", "Waterfall", "Protect"],
    items: ["Sharpedonite"]
  },
  "Sharpedo-Mega": {
    ability: "Strong Jaw",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Crunch", "Earthquake", "Waterfall", "Protect"],
    items: ["Sharpedonite"]
  },
  Wailmer: {
    ability: "Water Veil",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Brine", "Clear Smog", "Protect"],
    items: ["Eviolite"]
  },
  Wailord: {
    ability: "Water Veil",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Brine", "Water Spout", "Protect"],
    items: ["Leftovers"]
  },
  Numel: {
    ability: "Simple",
    nature: "Impish",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Flame Charge", "Will-O-Wisp", "Stealth Rock"],
    items: ["Eviolite"]
  },
  Camerupt: {
    ability: "Solid Rock",
    nature: "Quiet",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Heat Wave", "Earth Power", "Ancient Power", "Protect"],
    items: ["Cameruptite"]
  },
  "Camerupt-Mega": {
    ability: "Sheer Force",
    nature: "Quiet",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Heat Wave", "Earth Power", "Ancient Power", "Protect"],
    items: ["Cameruptite"]
  },
  Torkoal: {
    ability: "Drought",
    nature: "Quiet",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 2,
      spe: 0
    },
    moves: ["Eruption", "Earth Power", "Weather Ball", "Protect"],
    items: ["Charcoal", "Choice Specs", "Life Orb", "Sitrus Berry"]
  },
  Spoink: {
    ability: "Illuminate",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Psychic", "Power Gem", "Trailblaze", "Protect"],
    items: ["Power Herb"]
  },
  Grumpig: {
    ability: "Thick Fat",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 14,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 20,
      spe: 0
    },
    moves: ["Earth Power", "Psychic", "Power Gem", "Icy Wind"],
    items: ["Assault Vest", "Sitrus Berry", "Grassy Seed"]
  },
  Spinda: {
    ability: "Own Tempo",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dream Eater", "Uproar", "Double-Edge", "Protect"],
    items: ["Leftovers"]
  },
  Trapinch: {
    ability: "Arena Trap",
    nature: "Impish",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Stone Edge", "First Impression", "Feint"],
    items: ["Eviolite"]
  },
  Vibrava: {
    ability: "Levitate",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Dragon Claw", "Outrage", "Protect"],
    items: ["Eviolite"]
  },
  Flygon: {
    ability: "Levitate",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Earth Power", "Flamethrower", "Protect"],
    items: ["Life Orb", "Focus Sash", "Yache Berry", "Choice Band", "Air Balloon"]
  },
  Cacnea: {
    ability: "Water Absorb",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 30,
      def: 15,
      spa: 0,
      spd: 0,
      spe: 20
    },
    moves: ["Seed Bomb", "Drain Punch", "Trailblaze", "Swords Dance"],
    items: ["Eviolite"]
  },
  Cacturne: {
    ability: "Water Absorb",
    nature: "Naughty",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Knock Off", "Sucker Punch", "Leaf Storm", "Spikes"],
    items: ["Life Orb"]
  },
  Swablu: {
    ability: "Scrappy",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Moonblast", "Roost", "Cotton Guard", "Protect"],
    items: ["Eviolite"]
  },
  Altaria: {
    ability: "Cloud Nine",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Draco Meteor", "Hyper Voice", "Protect", "Tailwind"],
    items: ["Altarianite"]
  },
  "Altaria-Mega": {
    ability: "Pixilate",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Draco Meteor", "Hyper Voice", "Protect", "Tailwind"],
    items: ["Altarianite"]
  },
  Zangoose: {
    ability: "Toxic Boost",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Facade", "Knock Off", "Fake Out"],
    items: ["Toxic Orb"]
  },
  Seviper: {
    ability: "Infiltrator",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Flamethrower", "Sludge Bomb", "Dark Pulse", "Switcheroo"],
    items: ["Choice Scarf"]
  },
  Lunatone: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Charge Beam", "Confusion", "Protect"],
    items: ["Leftovers"]
  },
  Solrock: {
    ability: "Levitate",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Acrobatics", "Body Slam", "Bulldoze", "Protect"],
    items: ["Leftovers"]
  },
  Barboach: {
    ability: "Oblivious",
    nature: "Timid",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Ice Beam", "Earth Power", "Surf", "Stealth Rock"],
    items: ["Life Orb", "Eviolite"]
  },
  Whiscash: {
    ability: "Oblivious",
    nature: "Sassy",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Stealth Rock", "Earth Power", "Stone Edge", "Surf"],
    items: ["Heavy-Duty Boots"]
  },
  Corphish: {
    ability: "Adaptability",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 25,
      def: 10,
      spa: 0,
      spd: 30,
      spe: 0
    },
    moves: ["Liquidation", "Knock Off", "Aqua Jet", "Swords Dance"],
    items: ["Eviolite"]
  },
  Crawdaunt: {
    ability: "Adaptability",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Crabhammer", "Knock Off", "Aqua Jet"],
    items: ["Life Orb"]
  },
  Baltoy: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Charge Beam", "Confusion", "Protect"],
    items: ["Eviolite"]
  },
  Claydol: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Charge Beam", "Confusion", "Protect"],
    items: ["Leftovers"]
  },
  Lileep: {
    ability: "Suction Cups",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid", "Ancient Power", "Brine", "Protect"],
    items: ["Eviolite"]
  },
  Cradily: {
    ability: "Suction Cups",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid", "Ancient Power", "Brine", "Protect"],
    items: ["Leftovers"]
  },
  Anorith: {
    ability: "Battle Armor",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Aqua Jet", "Body Slam", "Protect"],
    items: ["Eviolite"]
  },
  Armaldo: {
    ability: "Battle Armor",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Body Slam", "Stone Edge", "Protect"],
    items: ["Leftovers"]
  },
  Feebas: {
    ability: "Adaptability",
    nature: "Hardy",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Blizzard", "Surf", "Muddy Water", "Tera Blast"],
    items: ["Choice Specs", "Loaded Dice", "Eject Pack", "Choice Band"]
  },
  Milotic: {
    ability: "Competitive",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 0,
      def: 17,
      spa: 8,
      spd: 5,
      spe: 4
    },
    moves: ["Ice Beam", "Scald", "Icy Wind", "Protect"],
    items: ["Sitrus Berry", "Leftovers", "Rindo Berry"]
  },
  Castform: {
    ability: "Forecast",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Weather Ball", "Thunderbolt", "Round", "Protect"],
    items: ["Sitrus Berry"]
  },
  "Castform-Rainy": {
    ability: "Forecast",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Weather Ball", "Thunderbolt", "Hydro Pump", "Protect"],
    items: ["Sitrus Berry"]
  },
  "Castform-Snowy": {
    ability: "Forecast",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Weather Ball", "Thunderbolt", "Blizzard", "Protect"],
    items: ["Sitrus Berry"]
  },
  "Castform-Sunny": {
    ability: "Forecast",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Weather Ball", "Thunderbolt", "Fire Blast", "Protect"],
    items: ["Sitrus Berry"]
  },
  Kecleon: {
    ability: "Color Change",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Sucker Punch", "Body Slam", "Protect"],
    items: ["Leftovers"]
  },
  Shuppet: {
    ability: "Cursed Body",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Sucker Punch", "Shadow Sneak", "Thunder Wave", "Trick"],
    items: ["Choice Band", "Life Orb", "Focus Sash", "Leftovers"]
  },
  Banette: {
    ability: "Frisk",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Poltergeist", "Encore", "Destiny Bond", "Will-O-Wisp"],
    items: ["Banettite"]
  },
  "Banette-Mega": {
    ability: "Prankster",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Poltergeist", "Encore", "Destiny Bond", "Will-O-Wisp"],
    items: ["Banettite"]
  },
  Duskull: {
    ability: "Levitate",
    nature: "Impish",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Icy Wind", "Will-O-Wisp", "Sleep Talk", "Rest"],
    items: ["Eviolite"]
  },
  Dusclops: {
    ability: "Pressure",
    nature: "Sassy",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 23,
      spa: 0,
      spd: 10,
      spe: 0
    },
    moves: ["Trick Room", "Night Shade", "Haze", "Will-O-Wisp"],
    items: ["Eviolite"]
  },
  Tropius: {
    ability: "Harvest",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Hurricane", "Wide Guard", "Leech Seed", "Substitute"],
    items: ["Sitrus Berry", "Covert Cloak", "Mental Herb"]
  },
  Chimecho: {
    ability: "Levitate",
    nature: "Bold",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Recover", "Stored Power", "Cosmic Power", "Charge Beam"],
    items: ["Chimechite"]
  },
  "Chimecho-Mega": {
    ability: "Levitate",
    nature: "Bold",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Recover", "Stored Power", "Cosmic Power", "Charge Beam"],
    items: ["Chimechite"]
  },
  Absol: {
    ability: "Justified",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Night Slash", "Shadow Claw", "Detect"],
    items: ["Absolite Z"]
  },
  "Absol-Mega": {
    ability: "Magic Bounce",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Psycho Cut", "Close Combat", "Sucker Punch", "Knock Off"],
    items: ["Absolite"]
  },
  "Absol-Mega-Z": {
    ability: "Sharpness",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Night Slash", "Shadow Claw", "Detect"],
    items: ["Absolite Z"]
  },
  Wynaut: {
    ability: "Shadow Tag",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Mirror Coat", "Amnesia", "Charm", "Counter"],
    items: ["Eviolite"]
  },
  Snorunt: {
    ability: "Ice Body",
    nature: "Jolly",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 25,
      def: 0,
      spa: 0,
      spd: 15,
      spe: 25
    },
    moves: ["Shadow Ball", "Crunch", "Facade", "Trailblaze"],
    items: ["Eviolite", "Choice Scarf", "Leftovers", "Icy Rock", "Babiri Berry"]
  },
  Glalie: {
    ability: "Inner Focus",
    nature: "Jolly",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Earthquake", "Spikes", "Explosion", "Protect"],
    items: ["Glalitite"]
  },
  "Glalie-Mega": {
    ability: "Refrigerate",
    nature: "Jolly",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Earthquake", "Spikes", "Explosion", "Protect"],
    items: ["Glalitite"]
  },
  Spheal: {
    ability: "Thick Fat",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Aurora Beam", "Blizzard", "Brine", "Protect"],
    items: ["Eviolite"]
  },
  Sealeo: {
    ability: "Thick Fat",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Aurora Beam", "Blizzard", "Brine", "Protect"],
    items: ["Eviolite"]
  },
  Walrein: {
    ability: "Thick Fat",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Aurora Beam", "Blizzard", "Brine", "Protect"],
    items: ["Leftovers"]
  },
  Clamperl: {
    ability: "Shell Armor",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Brine", "Muddy Water", "Protect"],
    items: ["Eviolite"]
  },
  Huntail: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Tail", "Bite", "Dive", "Protect"],
    items: ["Leftovers"]
  },
  Gorebyss: {
    ability: "Swift Swim",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Confusion", "Draining Kiss", "Protect"],
    items: ["Leftovers"]
  },
  Relicanth: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Tail", "Body Press", "Body Slam", "Protect"],
    items: ["Leftovers"]
  },
  Luvdisc: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Hydro Pump", "Flip Turn", "Wish", "Protect"],
    items: ["Heavy-Duty Boots", "Choice Specs", "Expert Belt", "Leftovers"]
  },
  Bagon: {
    ability: "Sheer Force",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Dragon Rush", "Iron Head", "Fire Fang", "Dragon Dance"],
    items: ["Life Orb", "Eviolite"]
  },
  Shelgon: {
    ability: "Overcoat",
    nature: "Impish",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Outrage", "Dragon Dance", "Rest", "Sleep Talk"],
    items: ["Eviolite"]
  },
  Salamence: {
    ability: "Intimidate",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Hyper Voice", "Protect", "Tailwind"],
    items: ["Salamencite"]
  },
  "Salamence-Mega": {
    ability: "Aerilate",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Hyper Voice", "Protect", "Tailwind"],
    items: ["Salamencite"]
  },
  Beldum: {
    ability: "Clear Body",
    nature: "Brave",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 30,
      def: 0,
      spa: 10,
      spd: 25,
      spe: 0
    },
    moves: ["Iron Defense"],
    items: ["Eviolite", "Choice Band", "Rocky Helmet", "Leftovers", "Sitrus Berry", "Assault Vest", "Life Orb", "Metal Coat", "Aguav Berry", "Air Balloon", "Enigma Berry", "Heavy-Duty Boots"]
  },
  Metang: {
    ability: "Clear Body",
    nature: "Impish",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Zen Headbutt", "Bullet Punch", "Rest"],
    items: ["Eviolite", "Chesto Berry"]
  },
  Metagross: {
    ability: "Clear Body",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Psychic Fangs", "Iron Head", "Stomping Tantrum", "Bullet Punch"],
    items: ["Assault Vest", "Life Orb", "Weakness Policy"]
  },
  "Metagross-Mega": {
    ability: "Tough Claws",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Psychic Fangs", "Iron Head", "Stomping Tantrum", "Protect"],
    items: ["Metagrossite"]
  },
  Regirock: {
    ability: "Clear Body",
    nature: "Impish",
    teraType: "Poison",
    sps: {
      hp: 25,
      atk: 0,
      def: 30,
      spa: 0,
      spd: 10,
      spe: 1
    },
    moves: ["Body Press", "Rock Slide", "Iron Defense", "Protect"],
    items: ["Grassy Seed", "Leftovers", "Choice Band", "Assault Vest"]
  },
  Regice: {
    ability: "Ice Body",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Blizzard", "Ice Beam", "Thunderbolt", "Protect"],
    items: ["Weakness Policy", "Assault Vest", "Choice Specs", "Leftovers", "Sitrus Berry", "Rocky Helmet"]
  },
  Registeel: {
    ability: "Clear Body",
    nature: "Impish",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Body Press", "Heavy Slam", "Iron Defense", "Protect"],
    items: ["Leftovers", "Grassy Seed", "Assault Vest", "Soft Sand"]
  },
  Latias: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Mist Ball", "Protect", "Tailwind"],
    items: ["Haban Berry", "Sitrus Berry", "Rocky Helmet", "Leftovers", "Grassy Seed", "Light Clay", "Assault Vest", "Roseli Berry", "Focus Sash", "Colbur Berry", "Electric Seed", "Mental Herb", "Latiosite"]
  },
  "Latias-Mega": {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Mist Ball", "Protect", "Tailwind"],
    items: ["Latiasite"]
  },
  Latios: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Luster Purge", "Protect", "Tailwind"],
    items: ["Life Orb", "Choice Scarf", "Focus Sash", "Choice Specs", "Haban Berry", "Weakness Policy"]
  },
  "Latios-Mega": {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Luster Purge", "Protect", "Tailwind"],
    items: ["Latiosite"]
  },
  Kyogre: {
    ability: "Drizzle",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 1,
      spa: 30,
      spd: 1,
      spe: 32
    },
    moves: ["Water Spout", "Origin Pulse", "Hydro Pump", "Protect"],
    items: ["Mystic Water", "Splash Plate", "Assault Vest"]
  },
  "Kyogre-Primal": {
    ability: "Primordial Sea",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 1,
      spa: 30,
      spd: 1,
      spe: 32
    },
    moves: ["Water Spout", "Origin Pulse", "Ice Beam", "Protect"],
    items: ["Blue Orb"]
  },
  Groudon: {
    ability: "Drought",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 26,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 6
    },
    moves: ["Precipice Blades", "High Horsepower", "Heat Crash", "Protect"],
    items: ["Clear Amulet", "Assault Vest", "Choice Band"]
  },
  "Groudon-Primal": {
    ability: "Desolate Land",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 26,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 6
    },
    moves: ["Precipice Blades", "Heat Crash", "Rock Slide", "Protect"],
    items: ["Red Orb"]
  },
  Rayquaza: {
    ability: "Air Lock",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 6,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 26
    },
    moves: ["Dragon Ascent", "Extreme Speed", "Protect", "Swords Dance"],
    items: ["Life Orb", "Clear Amulet"]
  },
  "Rayquaza-Mega": {
    ability: "Delta Stream",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 6,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 26
    },
    moves: ["Dragon Ascent", "Extreme Speed", "Protect", "Swords Dance"],
    items: ["Life Orb", "Clear Amulet"]
  },
  Jirachi: {
    ability: "Serene Grace",
    nature: "Careful",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Iron Head", "Wish", "Protect", "Fire Punch"],
    items: ["Leftovers"]
  },
  Deoxys: {
    ability: "Sheer Force",
    nature: "Naive",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Psycho Boost", "Future Sight", "Psychic", "Protect"],
    items: ["Life Orb"]
  },
  "Deoxys-Attack": {
    ability: "Pressure",
    nature: "Naive",
    teraType: "Stellar",
    sps: {
      hp: 1,
      atk: 25,
      def: 0,
      spa: 8,
      spd: 0,
      spe: 32
    },
    moves: ["Psycho Boost", "Superpower", "Knock Off", "Protect"],
    items: ["Focus Sash", "Power Herb"]
  },
  "Deoxys-Defense": {
    ability: "Pressure",
    nature: "Relaxed",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Night Shade", "Trick Room", "Teleport", "Recover"],
    items: ["Heavy-Duty Boots"]
  },
  "Deoxys-Speed": {
    ability: "Pressure",
    nature: "Naive",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Psycho Boost", "Superpower", "Knock Off", "Ice Beam"],
    items: ["Life Orb"]
  },
  Turtwig: {
    ability: "Shell Armor",
    nature: "Naughty",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Body Slam", "Zen Headbutt", "Giga Drain", "Shell Smash"],
    items: ["Eviolite", "White Herb", "Loaded Dice"]
  },
  Grotle: {
    ability: "Shell Armor",
    nature: "Relaxed",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Seed Bomb", "Bulldoze", "Shell Smash", "Roar"],
    items: ["Eject Pack", "Eviolite"]
  },
  Torterra: {
    ability: "Shell Armor",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Headlong Rush", "Wood Hammer", "Protect", "Shell Smash"],
    items: ["White Herb", "Choice Band", "Occa Berry", "Assault Vest"]
  },
  Chimchar: {
    ability: "Iron Fist",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Fire Punch", "U-turn", "Knock Off", "Stealth Rock"],
    items: ["Eviolite", "Focus Sash"]
  },
  Monferno: {
    ability: "Iron Fist",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Drain Punch", "Fire Punch", "Knock Off", "Swords Dance"],
    items: ["Eviolite", "Choice Band", "Choice Scarf"]
  },
  Infernape: {
    ability: "Blaze",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Close Combat", "Flare Blitz", "U-turn", "Switcheroo"],
    items: ["Choice Scarf"]
  },
  Piplup: {
    ability: "Competitive",
    nature: "Impish",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Ice Beam", "Surf", "Flip Turn", "Roost"],
    items: ["Eviolite", "Choice Scarf", "Leftovers", "Quick Claw", "Adrenaline Orb", "Choice Specs"]
  },
  Prinplup: {
    ability: "Competitive",
    nature: "Quiet",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Hydro Pump", "Ice Beam", "Surf", "Grass Knot"],
    items: ["Life Orb", "Eviolite"]
  },
  Empoleon: {
    ability: "Competitive",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 19,
      spd: 0,
      spe: 15
    },
    moves: ["Water Pulse", "Flash Cannon", "Roar", "Protect"],
    items: ["Leftovers"]
  },
  Starly: {
    ability: "Reckless",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Brave Bird", "Double-Edge", "U-turn", "Thief"],
    items: ["Choice Scarf", "Focus Sash", "Choice Band", "Life Orb"]
  },
  Staravia: {
    ability: "Reckless",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Double-Edge", "Brave Bird", "U-turn", "Final Gambit"],
    items: ["Choice Scarf", "Choice Band", "Focus Sash"]
  },
  Staraptor: {
    ability: "Intimidate",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brave Bird", "Close Combat", "U-turn", "Final Gambit"],
    items: ["Choice Scarf", "Focus Sash", "Meganiumite", "Choice Band"]
  },
  "Staraptor-Mega": {
    ability: "Contrary",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brave Bird", "Close Combat", "Protect", "Tailwind"],
    items: ["Staraptite"]
  },
  Bidoof: {
    ability: "Simple",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Tail", "Crunch", "Skull Bash", "Protect"],
    items: ["Eviolite"]
  },
  Bibarel: {
    ability: "Simple",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Jet", "Aqua Tail", "Bulldoze", "Protect"],
    items: ["Leftovers"]
  },
  Kricketot: {
    ability: "Shed Skin",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Bug Bite"],
    items: ["Focus Sash"]
  },
  Kricketune: {
    ability: "Technician",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Fell Stinger", "Trailblaze", "Sticky Web", "Taunt"],
    items: ["Focus Sash", "Heavy-Duty Boots", "Life Orb", "Muscle Band", "Sitrus Berry", "Leftovers"]
  },
  Shinx: {
    ability: "Guts",
    nature: "Adamant",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Wild Charge", "Crunch", "Facade", "Ice Fang"],
    items: ["Flame Orb", "Eviolite", "Leftovers", "Choice Scarf", "Expert Belt", "Choice Band", "Zap Plate"]
  },
  Luxio: {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Wild Charge", "Crunch", "Quick Attack", "Protect"],
    items: ["Eviolite"]
  },
  Luxray: {
    teraType: "Electric",
    ability: "Intimidate",
    items: ["Sitrus Berry"],
    nature: "Timid",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Wild Charge", "Volt Switch", "Snarl", "Protect"]
  },
  Budew: {
    ability: "Natural Cure",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Dazzling Gleam", "Energy Ball", "Protect"],
    items: ["Eviolite"]
  },
  Roserade: {
    ability: "Natural Cure",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Sludge Bomb", "Leaf Storm", "Petal Dance", "Protect"],
    items: ["Sitrus Berry"]
  },
  Cranidos: {
    ability: "Mold Breaker",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Stone Edge", "Zen Headbutt", "Trailblaze"],
    items: ["Life Orb", "Choice Scarf"]
  },
  Rampardos: {
    teraType: "Rock",
    ability: "Sheer Force",
    items: ["Sitrus Berry"],
    nature: "Adamant",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Crunch", "Rock Slide", "Protect"]
  },
  Shieldon: {
    ability: "Stall",
    nature: "Careful",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Iron Head", "Iron Defense", "Stone Edge", "Protect"],
    items: ["Eviolite"]
  },
  Bastiodon: {
    ability: "Soundproof",
    nature: "Calm",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 0,
      def: 1,
      spa: 0,
      spd: 11,
      spe: 22
    },
    moves: ["Body Press", "Iron Defense", "Foul Play", "Rest"],
    items: ["Leftovers"]
  },
  Burmy: {
    ability: "Shed Skin",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Bite", "Struggle Bug", "Tackle", "Protect"],
    items: ["Eviolite"]
  },
  Wormadam: {
    ability: "Anticipation",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Buzz", "Confusion", "Dream Eater", "Protect"],
    items: ["Leftovers"]
  },
  "Wormadam-Sandy": {
    ability: "Anticipation",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Bite", "Bulldoze", "Earthquake", "Protect"],
    items: ["Leftovers"]
  },
  "Wormadam-Trash": {
    ability: "Anticipation",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Buzz", "Confusion", "Dream Eater", "Protect"],
    items: ["Leftovers"]
  },
  Mothim: {
    ability: "Swarm",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Bug Buzz", "Confusion", "Protect"],
    items: ["Leftovers"]
  },
  Combee: {
    ability: "Hustle",
    nature: "Hasty",
    teraType: "Bug",
    sps: {
      hp: 1,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Bite"],
    items: ["Eviolite"]
  },
  Vespiquen: {
    ability: "Pressure",
    nature: "Sassy",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["U-turn", "Roost", "Spikes", "Toxic Spikes"],
    items: ["Heavy-Duty Boots"]
  },
  Pachirisu: {
    ability: "Volt Absorb",
    nature: "Jolly",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Nuzzle", "Follow Me", "Super Fang", "Protect"],
    items: ["Sitrus Berry", "Rocky Helmet", "Safety Goggles", "Focus Sash", "Electric Seed", "Covert Cloak", "Leftovers", "Mental Herb", "Aguav Berry"]
  },
  Buizel: {
    ability: "Water Veil",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 30,
      def: 0,
      spa: 0,
      spd: 5,
      spe: 30
    },
    moves: ["Wave Crash", "Ice Spinner", "Flip Turn", "Aqua Jet"],
    items: ["Choice Band", "Eviolite", "Choice Scarf"]
  },
  Floatzel: {
    ability: "Swift Swim",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Wave Crash", "Liquidation", "Aqua Jet", "Ice Spinner"],
    items: ["Heavy-Duty Boots"]
  },
  Cherubi: {
    ability: "Chlorophyll",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Draining Kiss", "Energy Ball", "Protect"],
    items: ["Eviolite"]
  },
  Cherrim: {
    ability: "Flower Gift",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Draining Kiss", "Energy Ball", "Protect"],
    items: ["Leftovers"]
  },
  "Cherrim-Sunshine": {
    ability: "Flower Gift",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Energy Ball", "Petal Dance", "Protect"],
    items: ["Leftovers"]
  },
  Shellos: {
    ability: "Sticky Hold",
    nature: "Impish",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earth Power", "Ice Beam", "Recover", "Stealth Rock"],
    items: ["Eviolite", "Custap Berry"]
  },
  Gastrodon: {
    ability: "Storm Drain",
    nature: "Quiet",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Hydro Pump", "Earth Power", "Ice Beam", "Tera Blast"],
    items: ["Choice Specs"]
  },
  Ambipom: {
    ability: "Technician",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Fake Out", "U-turn", "Knock Off", "Double Hit"],
    items: ["Life Orb"]
  },
  Drifloon: {
    ability: "Unburden",
    nature: "Lax",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Thunderbolt", "Tera Blast", "Shadow Ball", "Will-O-Wisp"],
    items: ["Grassy Seed", "Weakness Policy", "Oran Berry", "Flame Orb", "Choice Scarf"]
  },
  Drifblim: {
    ability: "Unburden",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 1,
      def: 30,
      spa: 0,
      spd: 7,
      spe: 26
    },
    moves: ["Acrobatics", "Tailwind", "Destiny Bond", "Will-O-Wisp"],
    items: ["Electric Seed"]
  },
  Buneary: {
    ability: "Run Away",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bounce", "Circle Throw", "Facade", "Protect"],
    items: ["Eviolite"]
  },
  Lopunny: {
    ability: "Limber",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Fake Out", "Triple Axel", "Protect"],
    items: ["Lopunnite"]
  },
  "Lopunny-Mega": {
    ability: "Scrappy",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Fake Out", "Triple Axel", "Protect"],
    items: ["Lopunnite"]
  },
  Mismagius: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Shadow Ball", "Trick", "Dazzling Gleam", "Destiny Bond"],
    items: ["Choice Scarf"]
  },
  Honchkrow: {
    ability: "Moxie",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Sucker Punch", "Brave Bird", "U-turn", "Night Slash"],
    items: ["Mirror Herb"]
  },
  Glameow: {
    ability: "Limber",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Assurance", "Bite", "Protect"],
    items: ["Eviolite"]
  },
  Purugly: {
    ability: "Thick Fat",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Body Slam", "Bulldoze", "Protect"],
    items: ["Leftovers"]
  },
  Chingling: {
    ability: "Levitate",
    nature: "Bold",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Charge Beam", "Stored Power", "Cosmic Power", "Recover"],
    items: ["Eviolite"]
  },
  Stunky: {
    ability: "Aftermath",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 3,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 31
    },
    moves: ["Gunk Shot", "Temper Flare", "Sucker Punch", "Knock Off"],
    items: ["Eviolite", "Life Orb"]
  },
  Skuntank: {
    ability: "Aftermath",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Gunk Shot", "Knock Off", "Sucker Punch", "Taunt"],
    items: ["Rocky Helmet"]
  },
  Bronzor: {
    ability: "Levitate",
    nature: "Relaxed",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Stealth Rock", "Trick Room", "Reflect", "Gyro Ball"],
    items: ["Eviolite"]
  },
  Bronzong: {
    ability: "Levitate",
    nature: "Sassy",
    teraType: "Water",
    sps: {
      hp: 19,
      atk: 0,
      def: 15,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Trick Room", "Body Press", "Iron Defense", "Hypnosis"],
    items: ["Sitrus Berry"]
  },
  Bonsly: {
    ability: "Sturdy",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 1,
      atk: 25,
      def: 10,
      spa: 0,
      spd: 30,
      spe: 0
    },
    moves: ["Earthquake", "Sucker Punch", "Stealth Rock", "Spikes"],
    items: ["Eviolite", "Custap Berry", "Leftovers", "Focus Sash", "Loaded Dice", "Heat Rock", "Heavy-Duty Boots", "Covert Cloak", "Stone Plate", "Assault Vest", "Weakness Policy"]
  },
  "Mime Jr.": {
    ability: "Soundproof",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Charge Beam", "Confusion", "Future Sight", "Protect"],
    items: ["Eviolite"]
  },
  Happiny: {
    ability: "Serene Grace",
    nature: "Careful",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Zen Headbutt", "Thunder Wave", "Rest", "Sleep Talk"],
    items: ["Eviolite", "King's Rock", "Leftovers", "Oran Berry", "Shell Bell"]
  },
  Chatot: {
    ability: "Keen Eye",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Cutter", "Boomburst", "Chatter", "Protect"],
    items: ["Leftovers"]
  },
  Spiritomb: {
    ability: "Infiltrator",
    nature: "Quiet",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Hex", "Snarl", "Trick Room", "Will-O-Wisp"],
    items: ["Roseli Berry", "Sitrus Berry", "Leftovers", "Lum Berry"]
  },
  Gible: {
    ability: "Rough Skin",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Scale Shot", "Swords Dance", "Protect"],
    items: ["Eviolite"]
  },
  Gabite: {
    ability: "Rough Skin",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Earthquake", "Iron Head", "Scale Shot", "Swords Dance"],
    items: ["Eviolite", "Loaded Dice", "Focus Sash"]
  },
  Garchomp: {
    ability: "Rough Skin",
    nature: "Jolly",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Dragon Claw", "Rock Slide", "Stomping Tantrum", "Protect"],
    items: ["Life Orb", "Choice Scarf", "Assault Vest", "Choice Band", "Sitrus Berry"]
  },
  "Garchomp-Mega": {
    ability: "Sand Force",
    nature: "Adamant",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Rock Slide", "Stomping Tantrum", "Scale Shot", "Protect"],
    items: ["Garchompite"]
  },
  "Garchomp-Mega-Z": {
    ability: "Levitate",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Earth Power", "Power Gem", "Protect"],
    items: ["Garchompite Z"]
  },
  Munchlax: {
    ability: "Thick Fat",
    nature: "Impish",
    teraType: "Dragon",
    sps: {
      hp: 11,
      atk: 0,
      def: 25,
      spa: 0,
      spd: 30,
      spe: 0
    },
    moves: ["Body Slam", "Curse", "Rest", "Sleep Talk"],
    items: ["Eviolite"]
  },
  Riolu: {
    ability: "Prankster",
    nature: "Impish",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["High Jump Kick", "Copycat", "Sunny Day", "Final Gambit"],
    items: ["Heat Rock", "Damp Rock", "Eviolite"]
  },
  Lucario: {
    ability: "Inner Focus",
    nature: "Timid",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Aura Sphere", "Flash Cannon", "Calm Mind", "Protect"],
    items: ["Lucarionite Z", "Lucarionite"]
  },
  "Lucario-Mega": {
    ability: "Adaptability",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Meteor Mash", "Bullet Punch", "Protect"],
    items: ["Lucarionite"]
  },
  "Lucario-Mega-Z": {
    ability: "Aura Guard",
    nature: "Timid",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Aura Sphere", "Flash Cannon", "Calm Mind", "Protect"],
    items: ["Lucarionite Z"]
  },
  Hippopotas: {
    ability: "Sand Stream",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Ice Fang", "Slack Off", "Stealth Rock"],
    items: ["Smooth Rock", "Eviolite"]
  },
  Hippowdon: {
    ability: "Sand Stream",
    nature: "Careful",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Stone Edge", "High Horsepower", "Protect", "Yawn"],
    items: ["Leftovers", "Sitrus Berry", "Smooth Rock", "Assault Vest"]
  },
  Skorupi: {
    ability: "Battle Armor",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Aqua Tail", "Assurance", "Protect"],
    items: ["Eviolite"]
  },
  Drapion: {
    ability: "Battle Armor",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Aqua Tail", "Assurance", "Protect"],
    items: ["Leftovers"]
  },
  Croagunk: {
    ability: "Dry Skin",
    nature: "Adamant",
    teraType: "Flying",
    sps: {
      hp: 7,
      atk: 24,
      def: 15,
      spa: 0,
      spd: 15,
      spe: 5
    },
    moves: ["Earthquake", "Drain Punch", "Knock Off", "Vacuum Wave"],
    items: ["Eviolite"]
  },
  Toxicroak: {
    ability: "Dry Skin",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Gunk Shot", "Close Combat", "Sucker Punch"],
    items: ["Leftovers"]
  },
  Carnivine: {
    ability: "Levitate",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bind", "Bite", "Power Whip", "Protect"],
    items: ["Leftovers"]
  },
  Finneon: {
    ability: "Swift Swim",
    nature: "Hardy",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Hydro Pump", "Blizzard", "Aqua Tail", "Chilling Water"],
    items: ["Quick Claw", "Eject Button", "Eviolite", "Fairy Feather", "Life Orb", "Choice Specs", "Damp Rock"]
  },
  Lumineon: {
    ability: "Storm Drain",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Ice Beam", "Surf", "Flip Turn", "Encore"],
    items: ["Heavy-Duty Boots", "Leftovers", "Rocky Helmet", "Assault Vest", "Electric Seed"]
  },
  Mantyke: {
    ability: "Swift Swim",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Blizzard", "Bubble", "Protect"],
    items: ["Eviolite"]
  },
  Snover: {
    ability: "Snow Warning",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Leaf Storm", "Blizzard", "Giga Drain", "Ice Shard"],
    items: ["Choice Scarf", "Icy Rock"]
  },
  Abomasnow: {
    ability: "Snow Warning",
    nature: "Quiet",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Blizzard", "Earth Power", "Energy Ball", "Protect"],
    items: ["Abomasite"]
  },
  "Abomasnow-Mega": {
    ability: "Snow Warning",
    nature: "Quiet",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Blizzard", "Earth Power", "Energy Ball", "Protect"],
    items: ["Abomasite"]
  },
  Weavile: {
    ability: "Pickpocket",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Knock Off", "Fake Out", "Triple Axel", "Protect"],
    items: ["Focus Sash", "King's Rock", "Wide Lens", "Life Orb"]
  },
  Magnezone: {
    ability: "Sturdy",
    nature: "Hardy",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Thunderbolt", "Flash Cannon", "Tera Blast", "Volt Switch"],
    items: ["Choice Specs"]
  },
  Lickilicky: {
    ability: "Own Tempo",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Tail", "Body Press", "Explosion", "Protect"],
    items: ["Leftovers"]
  },
  Rhyperior: {
    ability: "Solid Rock",
    nature: "Brave",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Rock Wrecker", "High Horsepower", "Rock Slide", "Protect"],
    items: ["Life Orb", "Weakness Policy", "Assault Vest", "White Herb", "Choice Band"]
  },
  Tangrowth: {
    ability: "Chlorophyll",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Ancient Power", "Energy Ball", "Protect"],
    items: ["Leftovers"]
  },
  Electivire: {
    ability: "Motor Drive",
    nature: "Calm",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 1,
      spd: 32,
      spe: 0
    },
    moves: ["Follow Me", "Protect", "Thunder Wave", "Electroweb"],
    items: ["Leftovers"]
  },
  Magmortar: {
    ability: "Vital Spirit",
    nature: "Bold",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 25,
      spa: 0,
      spd: 8,
      spe: 0
    },
    moves: ["Burning Jealousy", "Follow Me", "Protect", "Helping Hand"],
    items: ["Sitrus Berry"]
  },
  Togekiss: {
    ability: "Hustle",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Ancient Power", "Aura Sphere", "Protect"],
    items: ["Leftovers"]
  },
  Yanmega: {
    ability: "Speed Boost",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 5,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 29
    },
    moves: ["Air Slash", "Tailwind", "Bug Buzz", "Detect"],
    items: ["Focus Sash"]
  },
  Leafeon: {
    ability: "Chlorophyll",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Leaf Blade", "Play Rough", "Detect", "Fake Tears"],
    items: ["Focus Sash", "Life Orb", "Choice Band", "Miracle Seed"]
  },
  Glaceon: {
    ability: "Snow Cloak",
    nature: "Modest",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Blizzard", "Freeze-Dry", "Ice Shard", "Protect"],
    items: ["Bright Powder", "Choice Specs"]
  },
  Gliscor: {
    ability: "Poison Heal",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["High Horsepower", "Dual Wingbeat", "Protect", "Tailwind"],
    items: ["Toxic Orb", "Grassy Seed", "Life Orb", "Assault Vest", "Choice Scarf", "Psychic Seed", "Sitrus Berry"]
  },
  Mamoswine: {
    ability: "Oblivious",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["High Horsepower", "Icicle Crash", "Ice Shard", "Protect"],
    items: ["Focus Sash", "Life Orb", "Choice Scarf", "Choice Band", "Assault Vest"]
  },
  "Porygon-Z": {
    ability: "Adaptability",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Tri Attack", "Volt Switch", "Trick"],
    items: ["Choice Specs", "Life Orb", "Silk Scarf", "Choice Scarf", "Chople Berry", "Focus Sash"]
  },
  Gallade: {
    ability: "Sharpness",
    nature: "Adamant",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Sacred Sword", "Night Slash", "Psycho Cut", "Protect"],
    items: ["Life Orb", "Focus Sash", "Iron Ball", "Choice Band", "Psychic Seed", "Grassy Seed", "Sitrus Berry", "Scope Lens", "Expert Belt"]
  },
  "Gallade-Mega": {
    ability: "Inner Focus",
    nature: "Adamant",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Sacred Sword", "Psycho Cut", "Trick Room", "Wide Guard"],
    items: ["Galladite"]
  },
  Probopass: {
    ability: "Sand Force",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Earth Power", "Meteor Beam", "Flash Cannon", "Dazzling Gleam"],
    items: ["Power Herb"]
  },
  Dusknoir: {
    ability: "Frisk",
    nature: "Brave",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 15,
      spa: 0,
      spd: 18,
      spe: 0
    },
    moves: ["Phantom Force", "Trick Room", "Will-O-Wisp", "Taunt"],
    items: ["Mental Herb", "Leftovers", "Rocky Helmet", "Safety Goggles", "Sitrus Berry"]
  },
  Froslass: {
    ability: "Cursed Body",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Shadow Ball", "Aurora Veil", "Protect"],
    items: ["Froslassite"]
  },
  "Froslass-Mega": {
    ability: "Snow Warning",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Shadow Ball", "Aurora Veil", "Protect"],
    items: ["Froslassite"]
  },
  Rotom: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Thunderbolt", "Shadow Ball", "Volt Switch", "Trick"],
    items: ["Choice Scarf"]
  },
  "Rotom-Fan": {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Air Slash", "Thunderbolt", "Volt Switch", "Trick"],
    items: ["Choice Scarf"]
  },
  "Rotom-Frost": {
    ability: "Levitate",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 0,
      def: 9,
      spa: 25,
      spd: 0,
      spe: 0
    },
    moves: ["Blizzard", "Thunderbolt", "Protect", "Helping Hand"],
    items: ["Never-Melt Ice"]
  },
  "Rotom-Heat": {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Discharge", "Volt Switch", "Trick"],
    items: ["Choice Scarf", "Sitrus Berry", "Choice Specs"]
  },
  "Rotom-Mow": {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Leaf Storm", "Thunderbolt", "Volt Switch", "Electroweb"],
    items: ["Choice Scarf", "Sitrus Berry", "Leftovers", "Miracle Seed", "Occa Berry"]
  },
  "Rotom-Wash": {
    ability: "Levitate",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hydro Pump", "Thunderbolt", "Electroweb", "Will-O-Wisp"],
    items: ["Sitrus Berry", "Leftovers", "Choice Scarf", "Wide Lens", "Focus Sash", "Rindo Berry"]
  },
  Uxie: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Nasty Plot", "Psychic Noise", "Draining Kiss", "Encore"],
    items: ["Leftovers"]
  },
  Mesprit: {
    ability: "Levitate",
    nature: "Bold",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Stealth Rock", "Psychic Noise", "U-turn", "Healing Wish"],
    items: ["Colbur Berry"]
  },
  Azelf: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Psychic", "Flamethrower", "Dazzling Gleam", "Trick"],
    items: ["Choice Scarf"]
  },
  Dialga: {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Draco Meteor", "Fire Blast", "Dragon Pulse", "Thunder"],
    items: ["Choice Scarf"]
  },
  "Dialga-Origin": {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Steel Beam", "Stealth Rock", "Dragon Tail"],
    items: ["Adamant Crystal"]
  },
  Palkia: {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Substitute", "Spacial Rend", "Earth Power", "Dragon Tail"],
    items: ["Leftovers"]
  },
  "Palkia-Origin": {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Hydro Pump", "Fire Blast", "Draco Meteor", "Substitute"],
    items: ["Lustrous Globe"]
  },
  Heatran: {
    ability: "Flash Fire",
    nature: "Modest",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Heat Wave", "Earth Power", "Flash Cannon", "Protect"],
    items: ["Shuca Berry", "Life Orb", "Leftovers", "Assault Vest"]
  },
  "Heatran-Mega": {
    ability: "Water Compaction",
    nature: "Modest",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Heat Wave", "Earth Power", "Flash Cannon", "Protect"],
    items: ["Heatranite"]
  },
  Regigigas: {
    ability: "Slow Start",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["High Horsepower", "Drain Punch", "Knock Off", "Crush Grip"],
    items: ["Assault Vest", "Life Orb", "Leftovers", "Sitrus Berry", "Chople Berry", "Shell Bell", "Normal Gem"]
  },
  Giratina: {
    ability: "Pressure",
    nature: "Impish",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Dragon Tail", "Will-O-Wisp", "Defog", "Rest"],
    items: ["Heavy-Duty Boots"]
  },
  "Giratina-Origin": {
    ability: "Levitate",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 14,
      def: 14,
      spa: 0,
      spd: 0,
      spe: 6
    },
    moves: ["Poltergeist", "Dragon Tail", "Will-O-Wisp", "Defog"],
    items: ["Griseous Core"]
  },
  Cresselia: {
    ability: "Levitate",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 31,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Moonblast", "Lunar Blessing", "Trick Room", "Helping Hand"],
    items: ["Safety Goggles", "Rocky Helmet", "Mental Herb"]
  },
  Phione: {
    ability: "Hydration",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 31,
      spa: 1,
      spd: 1,
      spe: 0
    },
    moves: ["Scald", "Whirlpool", "Rest", "Sleep Talk"],
    items: ["Eviolite", "Chesto Berry"]
  },
  Manaphy: {
    ability: "Hydration",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Tail Glow", "Surf", "Energy Ball", "Alluring Voice"],
    items: ["Leftovers"]
  },
  Darkrai: {
    ability: "Bad Dreams",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Icy Wind", "Dark Void", "Protect"],
    items: ["Focus Sash", "Covert Cloak", "Wide Lens", "Choice Scarf", "Blunder Policy"]
  },
  "Darkrai-Mega": {
    ability: "Bad Dreams",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Icy Wind", "Dark Void", "Protect"],
    items: ["Darkranite"]
  },
  Shaymin: {
    ability: "Natural Cure",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Seed Flare", "Earth Power", "Air Slash", "Synthesis"],
    items: ["Heavy-Duty Boots"]
  },
  "Shaymin-Sky": {
    ability: "Serene Grace",
    nature: "Timid",
    teraType: "Flying",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Seed Flare", "Air Slash", "Earth Power", "Healing Wish"],
    items: ["Choice Scarf"]
  },
  Arceus: {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Bug": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Dark": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Dragon": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Dragon",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Electric": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Electric",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Fairy": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Fairy",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Fighting": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Fire": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Flying": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Flying",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Ghost": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Grass": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Ground": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Ice": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Poison": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Poison",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Psychic": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Psychic",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Rock": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Steel": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  "Arceus-Water": {
    ability: "Multitype",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 25,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 7
    },
    moves: ["Extreme Speed", "Shadow Claw", "Protect", "Swords Dance"],
    items: ["Clear Amulet", "Choice Band", "Life Orb", "Silk Scarf", "Covert Cloak", "Leftovers"]
  },
  Victini: {
    ability: "Victory Star",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Confusion", "Dazzling Gleam", "Overheat", "Protect"],
    items: ["Leftovers"]
  },
  Snivy: {
    ability: "Overgrow",
    nature: "Modest",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Leaf Storm", "Giga Drain", "Helping Hand", "Protect"],
    items: ["Eviolite"]
  },
  Servine: {
    ability: "Contrary",
    nature: "Timid",
    teraType: "Stellar",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Leaf Storm", "Tera Blast", "Synthesis", "Substitute"],
    items: ["Eviolite"]
  },
  Serperior: {
    ability: "Contrary",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Leaf Storm", "Dragon Pulse", "Giga Drain", "Protect"],
    items: ["Miracle Seed", "Wide Lens", "Choice Specs", "Focus Sash", "Leftovers", "Metronome"]
  },
  Tepig: {
    ability: "Sap Sipper",
    nature: "Careful",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flare Blitz", "Fire Punch", "Temper Flare", "Protect"],
    items: ["Eviolite"]
  },
  Pignite: {
    ability: "Blaze",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Close Combat", "Flare Blitz", "Knock Off", "Protect"],
    items: ["Eviolite"]
  },
  Emboar: {
    ability: "Reckless",
    nature: "Impish",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Flare Blitz", "High Horsepower", "Wild Charge", "Drain Punch"],
    items: ["Emboarite"]
  },
  "Emboar-Mega": {
    ability: "Mold Breaker",
    nature: "Impish",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Flare Blitz", "High Horsepower", "Wild Charge", "Drain Punch"],
    items: ["Emboarite"]
  },
  Oshawott: {
    ability: "Torrent",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 5,
      spa: 28,
      spd: 0,
      spe: 0
    },
    moves: ["Hydro Pump", "Blizzard", "Surf", "Fury Cutter"],
    items: ["Focus Sash"]
  },
  Dewott: {
    ability: "Torrent",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Chilling Water", "Hydro Pump", "Icy Wind", "Protect"],
    items: ["Eviolite"]
  },
  Samurott: {
    ability: "Torrent",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 6,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 27
    },
    moves: ["Aqua Jet", "Liquidation", "Swords Dance", "Flip Turn"],
    items: ["Mystic Water"]
  },
  "Samurott-Hisui": {
    ability: "Sharpness",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Sacred Sword", "Aqua Cutter", "Ceaseless Edge", "Flip Turn"],
    items: ["Choice Scarf", "Life Orb", "Focus Sash", "Choice Band", "Assault Vest", "Shell Bell"]
  },
  Patrat: {
    ability: "Run Away",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Facade", "Tackle", "Gunk Shot", "Protect"],
    items: ["Eviolite"]
  },
  Watchog: {
    ability: "Keen Eye",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Crunch", "Giga Impact", "Double-Edge", "Protect"],
    items: ["Sitrus Berry"]
  },
  Lillipup: {
    ability: "Vital Spirit",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Covet", "Giga Impact", "Protect"],
    items: ["Eviolite"]
  },
  Herdier: {
    ability: "Intimidate",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Covet", "Giga Impact", "Protect"],
    items: ["Eviolite"]
  },
  Stoutland: {
    ability: "Intimidate",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Covet", "Giga Impact", "Protect"],
    items: ["Leftovers"]
  },
  Purrloin: {
    ability: "Limber",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Snarl", "Night Slash", "Protect"],
    items: ["Eviolite"]
  },
  Liepard: {
    ability: "Limber",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Crunch", "Sucker Punch", "Knock Off", "Protect"],
    items: ["Choice Scarf"]
  },
  Pansage: {
    ability: "Gluttony",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Energy Ball", "Giga Drain", "Leaf Storm", "Protect"],
    items: ["Eviolite"]
  },
  Simisage: {
    ability: "Overgrow",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Solar Blade", "Fake Out", "Taunt", "Bullet Seed"],
    items: ["King's Rock"]
  },
  Pansear: {
    ability: "Gluttony",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Fire Blast", "Overheat", "Heat Wave", "Protect"],
    items: ["Eviolite"]
  },
  Simisear: {
    ability: "Blaze",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Flamethrower", "Focus Blast", "Overheat", "Protect"],
    items: ["Choice Scarf"]
  },
  Panpour: {
    ability: "Gluttony",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Hydro Pump", "Surf", "Protect"],
    items: ["Eviolite"]
  },
  Simipour: {
    ability: "Torrent",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 0,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 2,
      spe: 32
    },
    moves: ["Scald", "Flip Turn", "Icy Wind", "Fake Out"],
    items: ["Mystic Water"]
  },
  Munna: {
    ability: "Forewarn",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Dream Eater", "Future Sight", "Protect"],
    items: ["Eviolite"]
  },
  Musharna: {
    ability: "Forewarn",
    nature: "Sassy",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 2,
      def: 16,
      spa: 0,
      spd: 16,
      spe: 0
    },
    moves: ["Trick Room", "Psychic", "Moonblast", "Helping Hand"],
    items: ["Sitrus Berry", "Leftovers"]
  },
  Pidove: {
    ability: "Big Pecks",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Dual Wingbeat", "Facade", "Sky Attack", "Protect"],
    items: ["Eviolite"]
  },
  Tranquill: {
    ability: "Big Pecks",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Dual Wingbeat", "Facade", "Sky Attack", "Protect"],
    items: ["Eviolite"]
  },
  Unfezant: {
    ability: "Big Pecks",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brave Bird", "Dual Wingbeat", "Giga Impact", "Protect"],
    items: ["Leftovers"]
  },
  Blitzle: {
    ability: "Sap Sipper",
    nature: "Hasty",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Supercell Slam", "Thunderbolt", "Trailblaze", "Endeavor"],
    items: ["Wide Lens"]
  },
  Zebstrika: {
    ability: "Lightning Rod",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 25,
      atk: 0,
      def: 6,
      spa: 1,
      spd: 2,
      spe: 32
    },
    moves: ["Electroweb", "Protect", "Taunt", "Eerie Impulse"],
    items: ["Focus Sash", "Choice Band", "Assault Vest", "Shuca Berry", "Air Balloon", "Life Orb", "Covert Cloak"]
  },
  Roggenrola: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Press", "Bulldoze", "Earthquake", "Protect"],
    items: ["Eviolite"]
  },
  Boldore: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Press", "Bulldoze", "Earthquake", "Protect"],
    items: ["Eviolite"]
  },
  Gigalith: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Press", "Bulldoze", "Earthquake", "Protect"],
    items: ["Leftovers"]
  },
  Woobat: {
    ability: "Unaware",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Cutter", "Air Slash", "Future Sight", "Protect"],
    items: ["Eviolite"]
  },
  Swoobat: {
    ability: "Unaware",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Cutter", "Air Slash", "Future Sight", "Protect"],
    items: ["Leftovers"]
  },
  Drilbur: {
    ability: "Mold Breaker",
    nature: "Jolly",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Rock Slide", "Rapid Spin", "Stealth Rock"],
    items: ["Eviolite"]
  },
  Excadrill: {
    ability: "Sand Rush",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["High Horsepower", "Iron Head", "Rock Slide", "Protect"],
    items: ["Focus Sash"]
  },
  "Excadrill-Mega": {
    ability: "Piercing Drill",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["High Horsepower", "Iron Head", "Rock Slide", "Protect"],
    items: ["Excadrite"]
  },
  Audino: {
    ability: "Healer",
    nature: "Modest",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Dazzling Gleam", "Healing Wish", "Hyper Beam", "Protect"],
    items: ["Audinite"]
  },
  "Audino-Mega": {
    ability: "Healer",
    nature: "Modest",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Dazzling Gleam", "Healing Wish", "Hyper Beam", "Protect"],
    items: ["Audinite"]
  },
  Timburr: {
    ability: "Iron Fist",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 25,
      def: 20,
      spa: 0,
      spd: 20,
      spe: 0
    },
    moves: ["Drain Punch", "Knock Off", "Mach Punch", "Bulk Up"],
    items: ["Eviolite"]
  },
  Gurdurr: {
    ability: "Guts",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 3,
      def: 31,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Drain Punch", "Knock Off", "Mach Punch", "Defog"],
    items: ["Eviolite"]
  },
  Conkeldurr: {
    ability: "Guts",
    nature: "Lonely",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["High Horsepower", "Brick Break", "Knock Off", "Bulk Up"],
    items: ["Flame Orb", "Assault Vest", "Life Orb"]
  },
  Tympole: {
    ability: "Swift Swim",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid", "Bubble Beam", "Hydro Pump", "Protect"],
    items: ["Eviolite"]
  },
  Palpitoad: {
    ability: "Swift Swim",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid", "Bubble Beam", "Hydro Pump", "Protect"],
    items: ["Eviolite"]
  },
  Seismitoad: {
    ability: "Swift Swim",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bounce", "Brick Break", "Bulldoze", "Protect"],
    items: ["Leftovers"]
  },
  Throh: {
    ability: "Guts",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Close Combat", "Dynamic Punch", "Protect"],
    items: ["Leftovers"]
  },
  Sawk: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brick Break", "Bulldoze", "Close Combat", "Protect"],
    items: ["Leftovers"]
  },
  Sewaddle: {
    ability: "Overcoat",
    nature: "Hardy",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Seed Bomb", "Switcheroo", "Worry Seed", "Screech"],
    items: ["Choice Scarf", "Focus Sash", "Life Orb", "Weakness Policy"]
  },
  Swadloon: {
    ability: "Overcoat",
    nature: "Bold",
    teraType: "Bug",
    sps: {
      hp: 30,
      atk: 0,
      def: 16,
      spa: 0,
      spd: 20,
      spe: 0
    },
    moves: ["Giga Drain", "Iron Defense", "Light Screen", "Baton Pass"],
    items: ["Eviolite"]
  },
  Leavanny: {
    ability: "Overcoat",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Knock Off", "Pounce", "Leaf Blade", "Protect"],
    items: ["Focus Sash"]
  },
  Venipede: {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Double-Edge", "Poison Jab", "Pin Missile", "Protect"],
    items: ["Eviolite"]
  },
  Whirlipede: {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Double-Edge", "Poison Jab", "Mortal Spin", "Protect"],
    items: ["Eviolite"]
  },
  Scolipede: {
    ability: "Poison Point",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Megahorn", "Poison Jab", "Swords Dance", "Protect"],
    items: ["Focus Sash", "Leftovers"]
  },
  "Scolipede-Mega": {
    ability: "Shell Armor",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Megahorn", "Poison Jab", "Swords Dance", "Protect"],
    items: ["Scolipite"]
  },
  Cottonee: {
    ability: "Prankster",
    nature: "Bold",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Encore", "Memento", "Sunny Day"],
    items: ["Eviolite", "Heat Rock"]
  },
  Whimsicott: {
    ability: "Prankster",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Moonblast", "Encore", "Protect", "Tailwind"],
    items: ["Focus Sash", "Occa Berry", "Fairy Feather"]
  },
  Petilil: {
    ability: "Chlorophyll",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 25,
      spd: 15,
      spe: 25
    },
    moves: ["Energy Ball", "Tera Blast", "Giga Drain", "Sleep Powder"],
    items: ["Eviolite", "Life Orb", "Choice Specs"]
  },
  Lilligant: {
    ability: "Own Tempo",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Quiver Dance", "Giga Drain", "Tera Blast", "Pollen Puff"],
    items: ["Life Orb"]
  },
  "Lilligant-Hisui": {
    ability: "Chlorophyll",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 7,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 27
    },
    moves: ["Solar Blade", "Ice Spinner", "After You", "Healing Wish"],
    items: ["Focus Sash"]
  },
  Basculin: {
    ability: "Adaptability",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Flip Turn", "Aqua Jet", "Wave Crash", "Ice Beam"],
    items: ["Choice Specs"]
  },
  "Basculin-Blue-Striped": {
    ability: "Rock Head",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Jet", "Aqua Tail", "Liquidation", "Protect"],
    items: ["Leftovers"]
  },
  "Basculin-White-Striped": {
    ability: "Rattled",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Jet", "Bite", "Crunch", "Protect"],
    items: ["Eviolite"]
  },
  Sandile: {
    ability: "Moxie",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Stone Edge", "Crunch", "Stealth Rock"],
    items: ["Eviolite", "Life Orb", "Choice Scarf"]
  },
  Krokorok: {
    ability: "Intimidate",
    nature: "Jolly",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Earthquake", "Stone Edge", "Knock Off", "Stealth Rock"],
    items: ["Eviolite"]
  },
  Krookodile: {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Earthquake", "High Horsepower", "Crunch", "Rock Slide"],
    items: ["Assault Vest", "Choice Scarf", "Choice Band", "Focus Sash", "Sitrus Berry", "Life Orb", "Chople Berry"]
  },
  Darumaka: {
    ability: "Hustle",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Brick Break", "Dig", "Protect"],
    items: ["Eviolite"]
  },
  "Darumaka-Galar": {
    ability: "Hustle",
    nature: "Jolly",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brick Break", "Focus Punch", "Flare Blitz", "Protect"],
    items: ["Eviolite"]
  },
  Darmanitan: {
    ability: "Sheer Force",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Body Press", "Body Slam", "Protect"],
    items: ["Leftovers"]
  },
  "Darmanitan-Galar": {
    ability: "Gorilla Tactics",
    nature: "Jolly",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Focus Punch", "Giga Impact", "Hyper Beam", "Protect"],
    items: ["Leftovers"]
  },
  "Darmanitan-Galar-Zen": {
    ability: "Zen Mode",
    nature: "Jolly",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Flare Blitz", "Fire Blast", "Protect"],
    items: ["Leftovers"]
  },
  "Darmanitan-Zen": {
    ability: "Zen Mode",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Flare Blitz", "Fire Blast", "Protect"],
    items: ["Leftovers"]
  },
  Maractus: {
    ability: "Water Absorb",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Energy Ball", "Giga Drain", "Protect"],
    items: ["Leftovers"]
  },
  Dwebble: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Bite", "Bulldoze", "Rock Wrecker", "Protect"],
    items: ["Eviolite"]
  },
  Crustle: {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Press", "Bug Bite", "Rock Wrecker", "Protect"],
    items: ["Leftovers"]
  },
  Scraggy: {
    ability: "Intimidate",
    nature: "Sassy",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 12,
      spa: 0,
      spd: 21,
      spe: 0
    },
    moves: ["Foul Play", "Fake Out", "Coaching", "Endeavor"],
    items: ["Eviolite"]
  },
  Scrafty: {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 3,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 31
    },
    moves: ["Close Combat", "Poison Jab", "Knock Off", "Fake Out"],
    items: ["Assault Vest", "Chople Berry", "Roseli Berry", "Sitrus Berry", "Eject Button", "Leftovers"]
  },
  "Scrafty-Mega": {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 3,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 31
    },
    moves: ["Close Combat", "Knock Off", "Fake Out", "Detect"],
    items: ["Scraftinite"]
  },
  Sigilyph: {
    ability: "Wonder Skin",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Cutter", "Air Slash", "Ancient Power", "Protect"],
    items: ["Leftovers"]
  },
  Yamask: {
    ability: "Mummy",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Dream Eater", "Energy Ball", "Protect"],
    items: ["Eviolite"]
  },
  "Yamask-Galar": {
    ability: "Wandering Spirit",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Astonish", "Shadow Ball", "Hex", "Protect"],
    items: ["Eviolite"]
  },
  Cofagrigus: {
    ability: "Mummy",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Shadow Ball", "Will-O-Wisp", "Hex", "Protect"],
    items: ["Sitrus Berry"]
  },
  Tirtouga: {
    ability: "Solid Rock",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Jet", "Aqua Tail", "Stone Edge", "Protect"],
    items: ["Eviolite"]
  },
  Carracosta: {
    ability: "Solid Rock",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aqua Jet", "Aqua Tail", "Stone Edge", "Protect"],
    items: ["Leftovers"]
  },
  Archen: {
    ability: "Defeatist",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Acrobatics", "Head Smash", "Stone Edge", "Protect"],
    items: ["Eviolite"]
  },
  Archeops: {
    ability: "Defeatist",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Acrobatics", "Head Smash", "Stone Edge", "Protect"],
    items: ["Leftovers"]
  },
  Trubbish: {
    ability: "Stench",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Drain Punch", "Explosion", "Gunk Shot", "Protect"],
    items: ["Eviolite"]
  },
  Garbodor: {
    ability: "Stench",
    nature: "Modest",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Sludge Bomb", "Focus Blast", "Protect", "Gunk Shot"],
    items: ["Sitrus Berry"]
  },
  Zorua: {
    ability: "Illusion",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Sludge Bomb", "Extrasensory", "Dark Pulse", "Grass Knot"],
    items: ["Choice Specs", "Eviolite", "Life Orb"]
  },
  "Zorua-Hisui": {
    ability: "Illusion",
    nature: "Timid",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 0,
      def: 15,
      spa: 20,
      spd: 5,
      spe: 25
    },
    moves: ["Tera Blast", "U-turn", "Hex", "Will-O-Wisp"],
    items: ["Eviolite", "Choice Scarf", "Choice Specs"]
  },
  Zoroark: {
    ability: "Illusion",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Sludge Bomb", "Trick", "Focus Blast"],
    items: ["Leftovers"]
  },
  "Zoroark-Hisui": {
    ability: "Illusion",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Icy Wind", "Snarl", "Taunt", "Will-O-Wisp"],
    items: ["Focus Sash", "Choice Scarf", "Life Orb", "Choice Specs", "Bright Powder"]
  },
  Minccino: {
    ability: "Skill Link",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 11,
      atk: 25,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 30
    },
    moves: ["Tail Slap", "Triple Axel", "Tidy Up", "Encore"],
    items: ["Eviolite", "Life Orb"]
  },
  Cinccino: {
    ability: "Technician",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Tidy Up", "Tail Slap", "Knock Off", "Encore"],
    items: ["Loaded Dice"]
  },
  Gothita: {
    ability: "Shadow Tag",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 1,
      atk: 0,
      def: 5,
      spa: 30,
      spd: 0,
      spe: 30
    },
    moves: ["Psychic", "Thunderbolt", "Energy Ball", "Trick"],
    items: ["Choice Scarf"]
  },
  Gothorita: {
    ability: "Shadow Tag",
    nature: "Sassy",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Psychic", "Fake Out", "Trick Room", "Imprison"],
    items: ["Eviolite"]
  },
  Gothitelle: {
    ability: "Shadow Tag",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 26,
      spa: 0,
      spd: 0,
      spe: 7
    },
    moves: ["Psychic", "Fake Out", "Protect", "Taunt"],
    items: ["Leftovers"]
  },
  Solosis: {
    ability: "Regenerator",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Psychic", "Energy Ball", "Shadow Ball", "Recover"],
    items: ["Eviolite", "Leftovers"]
  },
  Duosion: {
    ability: "Magic Guard",
    nature: "Bold",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 0,
      spe: 1
    },
    moves: ["Stored Power", "Recover", "Calm Mind", "Acid Armor"],
    items: ["Eviolite"]
  },
  Reuniclus: {
    ability: "Magic Guard",
    nature: "Quiet",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Expanding Force", "Shadow Ball", "Protect", "Trick Room"],
    items: ["Life Orb", "Colbur Berry", "Focus Sash", "Mental Herb", "Sitrus Berry"]
  },
  Ducklett: {
    ability: "Keen Eye",
    nature: "Gentle",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Brave Bird", "Surf", "Defog", "Roost"],
    items: ["Eviolite", "Heavy-Duty Boots", "Assault Vest", "Mystic Water", "Damp Rock", "Wide Lens", "Quick Claw"]
  },
  Swanna: {
    ability: "Big Pecks",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 0,
      spd: 9,
      spe: 24
    },
    moves: ["Surf", "Knock Off", "Defog", "Roost"],
    items: ["Heavy-Duty Boots"]
  },
  Vanillite: {
    ability: "Ice Body",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Flash Cannon", "Frost Breath", "Protect"],
    items: ["Eviolite"]
  },
  Vanillish: {
    ability: "Ice Body",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Flash Cannon", "Frost Breath", "Protect"],
    items: ["Eviolite"]
  },
  Vanilluxe: {
    ability: "Snow Warning",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Weather Ball", "Aurora Veil", "Protect"],
    items: ["Light Clay", "Choice Scarf", "Never-Melt Ice", "Focus Band", "Life Orb"]
  },
  Deerling: {
    ability: "Serene Grace",
    nature: "Jolly",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Zen Headbutt", "Headbutt", "Bulldoze", "Bullet Seed"],
    items: ["Eviolite"]
  },
  Sawsbuck: {
    ability: "Chlorophyll",
    nature: "Adamant",
    teraType: "Stellar",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Double-Edge", "High Horsepower", "Throat Chop", "Horn Leech"],
    items: ["Choice Band", "Focus Sash", "Life Orb", "Choice Scarf", "Bright Powder", "Clear Amulet"]
  },
  Emolga: {
    ability: "Motor Drive",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Thunderbolt", "Encore", "Protect", "Tailwind"],
    items: ["Focus Sash", "Sitrus Berry"]
  },
  Karrablast: {
    ability: "Swarm",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Bite", "Counter", "Megahorn", "Protect"],
    items: ["Eviolite"]
  },
  Escavalier: {
    ability: "Swarm",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brutal Swing", "Bug Bite", "Megahorn", "Protect"],
    items: ["Leftovers"]
  },
  Foongus: {
    ability: "Regenerator",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Sludge Bomb", "Giga Drain", "Spore", "Synthesis"],
    items: ["Eviolite"]
  },
  Amoonguss: {
    ability: "Regenerator",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 31,
      atk: 0,
      def: 25,
      spa: 0,
      spd: 10,
      spe: 0
    },
    moves: ["Sludge Bomb", "Spore", "Rage Powder", "Protect"],
    items: ["Rocky Helmet", "Sitrus Berry"]
  },
  Frillish: {
    ability: "Water Absorb",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Blizzard", "Brine", "Protect"],
    items: ["Eviolite"]
  },
  Jellicent: {
    ability: "Water Absorb",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Blizzard", "Brine", "Protect"],
    items: ["Leftovers"]
  },
  Alomomola: {
    ability: "Regenerator",
    nature: "Sassy",
    teraType: "Water",
    sps: {
      hp: 4,
      atk: 0,
      def: 30,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Flip Turn", "Mirror Coat", "Play Rough", "Aqua Jet"],
    items: ["Assault Vest"]
  },
  Joltik: {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Thunder", "Bug Buzz", "Giga Drain", "Volt Switch"],
    items: ["Choice Scarf"]
  },
  Galvantula: {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Sticky Web", "Thunder", "Bug Buzz", "Thunder Wave"],
    items: ["Focus Sash"]
  },
  Ferroseed: {
    ability: "Iron Barbs",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Bullet Seed", "Steel Roller", "Protect"],
    items: ["Eviolite"]
  },
  Ferrothorn: {
    ability: "Iron Barbs",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Body Press", "Steel Roller", "Protect"],
    items: ["Leftovers"]
  },
  Klink: {
    ability: "Plus",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Bind", "Facade", "Protect"],
    items: ["Eviolite"]
  },
  Klang: {
    ability: "Plus",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Bind", "Facade", "Protect"],
    items: ["Eviolite"]
  },
  Klinklang: {
    ability: "Plus",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Bind", "Facade", "Protect"],
    items: ["Leftovers"]
  },
  Tynamo: {
    ability: "Levitate",
    nature: "Adamant",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Charge"],
    items: ["Eviolite", "Leftovers", "Zap Plate", "Wiki Berry", "Magnet"]
  },
  Eelektrik: {
    ability: "Levitate",
    nature: "Relaxed",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Giga Drain", "U-turn", "Knock Off", "Super Fang"],
    items: ["Eviolite"]
  },
  Eelektross: {
    ability: "Levitate",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Flamethrower", "Thunderbolt", "Discharge", "Protect"],
    items: ["Eelektrossite"]
  },
  "Eelektross-Mega": {
    ability: "Eelevate",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Flamethrower", "Thunderbolt", "Discharge", "Protect"],
    items: ["Eelektrossite"]
  },
  Elgyem: {
    ability: "Telepathy",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Confusion", "Dark Pulse", "Psychic", "Protect"],
    items: ["Eviolite"]
  },
  Beheeyem: {
    ability: "Telepathy",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Confusion", "Dark Pulse", "Future Sight", "Protect"],
    items: ["Leftovers"]
  },
  Litwick: {
    ability: "Flash Fire",
    nature: "Quiet",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Overheat", "Shadow Ball", "Trick Room", "Memento"],
    items: ["Air Balloon"]
  },
  Lampent: {
    ability: "Infiltrator",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Energy Ball", "Shadow Ball", "Trick"],
    items: ["Choice Specs"]
  },
  Chandelure: {
    ability: "Flash Fire",
    nature: "Quiet",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Heat Wave", "Shadow Ball", "Protect", "Trick Room"],
    items: ["Focus Sash", "Sitrus Berry", "Colbur Berry", "Grassy Seed", "Leftovers", "Choice Specs", "Life Orb", "Passho Berry", "Eject Button"]
  },
  "Chandelure-Mega": {
    ability: "Infiltrator",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Heat Wave", "Shadow Ball", "Protect", "Trick Room"],
    items: ["Chandelurite"]
  },
  Axew: {
    ability: "Mold Breaker",
    nature: "Adamant",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Outrage", "Stomping Tantrum", "Dragon Dance", "Substitute"],
    items: ["Eviolite"]
  },
  Fraxure: {
    ability: "Mold Breaker",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Outrage", "First Impression", "Poison Jab", "Low Kick"],
    items: ["Choice Band"]
  },
  Haxorus: {
    ability: "Mold Breaker",
    nature: "Jolly",
    teraType: "Dragon",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["First Impression", "Outrage", "Earthquake", "Poison Jab"],
    items: ["Choice Band"]
  },
  Cubchoo: {
    ability: "Slush Rush",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 25,
      def: 15,
      spa: 0,
      spd: 0,
      spe: 25
    },
    moves: ["Liquidation", "Crunch", "Body Press", "Icicle Spear"],
    items: ["Choice Band", "Eviolite", "Life Orb", "Loaded Dice", "Choice Specs"]
  },
  Beartic: {
    ability: "Swift Swim",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Protect", "Icicle Spear", "Close Combat", "Encore"],
    items: ["Leftovers"]
  },
  Cryogonal: {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Rapid Spin", "Freeze-Dry", "Recover", "Haze"],
    items: ["Heavy-Duty Boots"]
  },
  Shelmet: {
    ability: "Hydration",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Acid", "Bug Buzz", "Protect"],
    items: ["Eviolite"]
  },
  Accelgor: {
    ability: "Hydration",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Acid", "Acid Spray", "Protect"],
    items: ["Leftovers"]
  },
  Stunfisk: {
    ability: "Static",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Earthquake", "Discharge", "Rock Slide", "Protect"],
    items: ["Sitrus Berry"]
  },
  "Stunfisk-Galar": {
    ability: "Mimicry",
    nature: "Quiet",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 0,
      def: 25,
      spa: 0,
      spd: 9,
      spe: 0
    },
    moves: ["Earthquake", "Steel Beam", "Rock Slide", "Protect"],
    items: ["Sitrus Berry"]
  },
  Mienfoo: {
    ability: "Regenerator",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["High Jump Kick", "U-turn", "Knock Off", "Fake Out"],
    items: ["Eviolite", "Choice Scarf"]
  },
  Mienshao: {
    ability: "Inner Focus",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Fake Out", "Feint", "Wide Guard"],
    items: ["Focus Sash"]
  },
  Druddigon: {
    ability: "Rough Skin",
    nature: "Jolly",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Outrage", "Dragon Claw", "Protect"],
    items: ["Leftovers"]
  },
  Golett: {
    ability: "Iron Fist",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Poltergeist", "Earthquake", "Thunder Punch", "Ice Punch"],
    items: ["Choice Scarf", "Assault Vest"]
  },
  Golurk: {
    ability: "Iron Fist",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Headlong Rush", "Poltergeist", "Stone Edge", "Protect"],
    items: ["Focus Sash", "Life Orb"]
  },
  "Golurk-Mega": {
    ability: "Unseen Fist",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Headlong Rush", "Poltergeist", "Ice Punch", "Protect"],
    items: ["Golurkite"]
  },
  Pawniard: {
    ability: "Defiant",
    nature: "Jolly",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Iron Head", "Tera Blast", "Sucker Punch", "Swords Dance"],
    items: ["Eviolite", "Life Orb"]
  },
  Bisharp: {
    ability: "Defiant",
    nature: "Adamant",
    teraType: "Flying",
    sps: {
      hp: 27,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 7
    },
    moves: ["Swords Dance", "Sucker Punch", "Iron Head", "Throat Chop"],
    items: ["Eviolite"]
  },
  Bouffalant: {
    ability: "Reckless",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Body Slam", "Giga Impact", "Protect"],
    items: ["Leftovers"]
  },
  Rufflet: {
    ability: "Sheer Force",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Brave Bird", "Close Combat", "Body Slam", "Protect"],
    items: ["Eviolite"]
  },
  Braviary: {
    ability: "Defiant",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Tailwind", "Brave Bird", "Protect"],
    items: ["Covert Cloak"]
  },
  "Braviary-Hisui": {
    ability: "Sheer Force",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Psychic", "Hurricane", "Heat Wave", "Agility"],
    items: ["Life Orb"]
  },
  Vullaby: {
    ability: "Weak Armor",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 30,
      def: 10,
      spa: 0,
      spd: 0,
      spe: 25
    },
    moves: ["Brave Bird", "U-turn", "Knock Off", "Roost"],
    items: ["Eviolite", "Choice Scarf"]
  },
  Mandibuzz: {
    ability: "Overcoat",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 23,
      atk: 0,
      def: 5,
      spa: 1,
      spd: 29,
      spe: 8
    },
    moves: ["Foul Play", "Tailwind", "Snarl", "Roost"],
    items: ["Rocky Helmet"]
  },
  Heatmor: {
    ability: "Gluttony",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Belch", "Burning Jealousy", "Fire Blast", "Protect"],
    items: ["Leftovers"]
  },
  Durant: {
    ability: "Swarm",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Beat Up", "Bite", "First Impression", "Protect"],
    items: ["Leftovers"]
  },
  Deino: {
    ability: "Hustle",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Outrage", "Crunch", "Ice Fang", "Fire Fang"],
    items: ["Choice Band", "Eviolite", "Choice Specs", "Heavy-Duty Boots", "Dragon Fang", "Wide Lens", "Zoom Lens", "Choice Scarf", "Life Orb", "Silk Scarf", "Blunder Policy"]
  },
  Zweilous: {
    ability: "Hustle",
    nature: "Brave",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Outrage", "Crunch", "Zen Headbutt", "Stomping Tantrum"],
    items: ["Choice Band"]
  },
  Hydreigon: {
    ability: "Levitate",
    nature: "Modest",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Earth Power", "Dark Pulse", "Snarl"],
    items: ["Choice Scarf", "Assault Vest", "Focus Sash", "Life Orb", "Focus Band", "Roseli Berry", "Choice Specs"]
  },
  Larvesta: {
    ability: "Flame Body",
    nature: "Impish",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flare Blitz", "U-turn", "Will-O-Wisp", "Morning Sun"],
    items: ["Eviolite", "Heavy-Duty Boots"]
  },
  Volcarona: {
    ability: "Flame Body",
    nature: "Modest",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Heat Wave", "Struggle Bug", "Protect", "Quiver Dance"],
    items: ["Leftovers", "Grassy Seed", "Sitrus Berry", "Rocky Helmet", "Focus Sash", "Charti Berry"]
  },
  Cobalion: {
    ability: "Justified",
    nature: "Impish",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 0,
      def: 31,
      spa: 0,
      spd: 3,
      spe: 0
    },
    moves: ["Body Press", "Iron Head", "Iron Defense", "Protect"],
    items: ["Grassy Seed", "Leftovers", "Life Orb", "Psychic Seed", "Electric Seed", "Assault Vest", "Expert Belt"]
  },
  Terrakion: {
    ability: "Justified",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["High Horsepower", "Sacred Sword", "Rock Slide", "Protect"],
    items: ["Life Orb", "Focus Sash", "Choice Band", "Choice Scarf", "Assault Vest", "Chople Berry", "Iron Ball", "Expert Belt", "Passho Berry", "White Herb", "Weakness Policy", "Mirror Herb"]
  },
  Virizion: {
    ability: "Justified",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Sacred Sword", "Horn Leech", "Protect", "Swords Dance"],
    items: ["Life Orb", "Assault Vest", "Miracle Seed", "Choice Band", "Choice Scarf", "Weakness Policy", "Occa Berry"]
  },
  Tornadus: {
    ability: "Prankster",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 31,
      atk: 0,
      def: 4,
      spa: 20,
      spd: 1,
      spe: 10
    },
    moves: ["Bleakwind Storm", "Tailwind", "Protect", "Taunt"],
    items: ["Sky Plate", "Covert Cloak", "Sharp Beak", "Focus Sash", "Rocky Helmet"]
  },
  "Tornadus-Therian": {
    ability: "Regenerator",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 2,
      spd: 9,
      spe: 21
    },
    moves: ["Bleakwind Storm", "U-turn", "Knock Off", "Heat Wave"],
    items: ["Heavy-Duty Boots"]
  },
  Thundurus: {
    ability: "Prankster",
    nature: "Bold",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 20,
      spa: 0,
      spd: 13,
      spe: 0
    },
    moves: ["Wildbolt Storm", "Thunder Wave", "Eerie Impulse", "Rain Dance"],
    items: ["Covert Cloak", "Sitrus Berry", "Safety Goggles", "Ability Shield"]
  },
  "Thundurus-Therian": {
    ability: "Volt Absorb",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Nasty Plot", "Thunderbolt", "Tera Blast", "Agility"],
    items: ["Heavy-Duty Boots"]
  },
  Reshiram: {
    ability: "Turboblaze",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Blue Flare", "Draco Meteor", "Earth Power", "Shadow Ball"],
    items: ["Choice Specs"]
  },
  Zekrom: {
    ability: "Teravolt",
    nature: "Jolly",
    teraType: "Flying",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Dragon Dance", "Bolt Strike", "Dragon Claw", "Substitute"],
    items: ["Leftovers"]
  },
  Landorus: {
    ability: "Sheer Force",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 24,
      atk: 0,
      def: 3,
      spa: 30,
      spd: 1,
      spe: 8
    },
    moves: ["Sandsear Storm", "Sludge Bomb", "Earth Power", "Protect"],
    items: ["Life Orb"]
  },
  "Landorus-Therian": {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 19,
      atk: 15,
      def: 1,
      spa: 0,
      spd: 16,
      spe: 15
    },
    moves: ["Earthquake", "Stomping Tantrum", "Rock Slide", "U-turn"],
    items: ["Choice Band", "Choice Scarf", "Clear Amulet"]
  },
  Kyurem: {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Draco Meteor", "Ice Beam", "Freeze-Dry", "Focus Blast"],
    items: ["Choice Specs"]
  },
  "Kyurem-Black": {
    ability: "Teravolt",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Dragon Dance", "Fusion Bolt", "Icicle Spear", "Scale Shot"],
    items: ["Loaded Dice"]
  },
  "Kyurem-White": {
    ability: "Turboblaze",
    nature: "Modest",
    teraType: "Ice",
    sps: {
      hp: 17,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 1,
      spe: 14
    },
    moves: ["Blizzard", "Freeze-Dry", "Draco Meteor", "Earth Power"],
    items: ["Choice Specs"]
  },
  Keldeo: {
    ability: "Justified",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Surf", "Aura Sphere", "Vacuum Wave", "Flip Turn"],
    items: ["Heavy-Duty Boots"]
  },
  "Keldeo-Resolute": {
    ability: "Justified",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Bubble Beam", "Focus Blast", "Hydro Pump", "Protect"],
    items: ["Leftovers"]
  },
  Meloetta: {
    ability: "Serene Grace",
    nature: "Timid",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Hyper Voice", "Psychic", "Shadow Ball", "Trick"],
    items: ["Choice Specs"]
  },
  "Meloetta-Pirouette": {
    ability: "Serene Grace",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 3,
      def: 0,
      spa: 0,
      spd: 30,
      spe: 1
    },
    moves: ["Relic Song", "Close Combat", "U-turn", "Protect"],
    items: ["Focus Sash"]
  },
  Genesect: {
    ability: "Download",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Bug Buzz", "Charge Beam", "Protect"],
    items: ["Leftovers"]
  },
  "Genesect-Burn": {
    ability: "Download",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Bug Buzz", "Charge Beam", "Protect"],
    items: ["Leftovers"]
  },
  "Genesect-Chill": {
    ability: "Download",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Bug Buzz", "Charge Beam", "Protect"],
    items: ["Leftovers"]
  },
  "Genesect-Douse": {
    ability: "Download",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Bug Buzz", "Charge Beam", "Protect"],
    items: ["Leftovers"]
  },
  "Genesect-Shock": {
    ability: "Download",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Bug Buzz", "Charge Beam", "Protect"],
    items: ["Leftovers"]
  },
  Chespin: {
    ability: "Bulletproof",
    nature: "Impish",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Bullet Seed", "Spikes", "Synthesis", "Roar"],
    items: ["Eviolite", "Oran Berry"]
  },
  Quilladin: {
    ability: "Overgrow",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Drain Punch", "Rock Slide", "Grassy Glide", "Belly Drum"],
    items: ["Eviolite"]
  },
  Chesnaught: {
    ability: "Bulletproof",
    nature: "Impish",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Body Press", "Grassy Glide", "Iron Defense", "Spiky Shield"],
    items: ["Chesnaughtite"]
  },
  "Chesnaught-Mega": {
    ability: "Bulletproof",
    nature: "Impish",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Body Press", "Grassy Glide", "Iron Defense", "Spiky Shield"],
    items: ["Chesnaughtite"]
  },
  Fennekin: {
    ability: "Magician",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flamethrower", "Psychic", "Calm Mind", "Wish"],
    items: ["Eviolite", "Aguav Berry", "Quick Claw", "Focus Sash", "Life Orb", "Choice Specs", "White Herb", "Chesto Berry", "Charcoal", "Leftovers", "Oran Berry", "Figy Berry"]
  },
  Braixen: {
    ability: "Blaze",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 11,
      atk: 0,
      def: 10,
      spa: 24,
      spd: 20,
      spe: 1
    },
    moves: ["Flamethrower", "Psychic", "Foul Play", "Protect"],
    items: ["Eviolite"]
  },
  Delphox: {
    ability: "Blaze",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Heat Wave", "Psychic", "Nasty Plot", "Protect"],
    items: ["Delphoxite"]
  },
  "Delphox-Mega": {
    ability: "Levitate",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Heat Wave", "Psychic", "Nasty Plot", "Protect"],
    items: ["Delphoxite"]
  },
  Froakie: {
    ability: "Torrent",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Hydro Pump", "Ice Beam", "Tera Blast", "Spikes"],
    items: ["Eviolite", "Choice Scarf"]
  },
  Frogadier: {
    ability: "Protean",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Ice Beam", "Surf", "U-turn", "Spikes"],
    items: ["Choice Specs", "Heavy-Duty Boots", "Choice Scarf"]
  },
  Greninja: {
    ability: "Battle Bond",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ice Beam", "Dark Pulse", "Water Shuriken", "Protect"],
    items: ["Focus Sash", "Life Orb", "Choice Specs", "Weakness Policy", "Mirror Herb", "Choice Band", "Rindo Berry", "Expert Belt"]
  },
  "Greninja-Ash": {
    ability: "Battle Bond",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Bubble", "Hydro Cannon", "Protect"],
    items: ["Leftovers"]
  },
  "Greninja-Bond": {
    ability: "Battle Bond",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 0,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Blizzard", "Flip Turn", "Protect"],
    items: ["Greninjite", "Focus Sash"]
  },
  "Greninja-Mega": {
    ability: "Protean",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ice Beam", "Dark Pulse", "Water Shuriken", "Protect"],
    items: ["Greninjite"]
  },
  Bunnelby: {
    ability: "Pickup",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bounce", "Brick Break", "Bulldoze", "Protect"],
    items: ["Eviolite"]
  },
  Diggersby: {
    ability: "Huge Power",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Earthquake", "Stone Edge", "Giga Impact", "Protect"],
    items: ["Choice Scarf"]
  },
  Fletchling: {
    ability: "Gale Wings",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 25,
      def: 0,
      spa: 0,
      spd: 8,
      spe: 32
    },
    moves: ["U-turn", "Flame Charge", "Dual Wingbeat", "Roost"],
    items: ["Focus Sash", "Choice Band", "Heavy-Duty Boots", "Sharp Beak", "Leftovers", "Eviolite", "Iapapa Berry", "Oran Berry", "Eject Button", "Sitrus Berry", "Choice Specs", "Covert Cloak"]
  },
  Fletchinder: {
    ability: "Gale Wings",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Flare Blitz", "U-turn", "Roost", "Defog"],
    items: ["Heavy-Duty Boots", "Eviolite"]
  },
  Talonflame: {
    ability: "Gale Wings",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brave Bird", "Flare Blitz", "Protect", "Tailwind"],
    items: ["Sharp Beak", "Focus Sash", "Expert Belt", "Life Orb", "Charcoal", "Black Belt"]
  },
  Scatterbug: {
    ability: "Compound Eyes",
    nature: "Naughty",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Bug Bite"],
    items: ["Eviolite", "Leftovers"]
  },
  Spewpa: {
    ability: "Friend Guard",
    nature: "Docile",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Bug Bite"],
    items: ["Eviolite"]
  },
  Vivillon: {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Protect", "Rage Powder", "Sleep Powder"],
    items: ["Focus Sash", "Choice Scarf", "Adrenaline Orb"]
  },
  "Vivillon-Fancy": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Pokeball": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  Litleo: {
    ability: "Moxie",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 25,
      def: 17,
      spa: 0,
      spd: 0,
      spe: 23
    },
    moves: ["Flare Blitz", "Hyper Voice", "Wild Charge", "Flame Charge"],
    items: ["Eviolite", "Throat Spray", "Choice Specs"]
  },
  Pyroar: {
    ability: "Unnerve",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Heat Wave", "Scorching Sands", "Protect"],
    items: ["Pyroarite"]
  },
  "Pyroar-Mega": {
    ability: "Fire Mane",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Heat Wave", "Scorching Sands", "Protect"],
    items: ["Pyroarite"]
  },
  Flabébé: {
    ability: "Flower Veil",
    nature: "Calm",
    teraType: "Fairy",
    sps: {
      hp: 24,
      atk: 0,
      def: 21,
      spa: 0,
      spd: 21,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Stored Power", "Calm Mind", "Baton Pass"],
    items: ["Eviolite"]
  },
  Floette: {
    ability: "Flower Veil",
    nature: "Calm",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Stored Power", "Calm Mind", "Baton Pass"],
    items: ["Eviolite"]
  },
  "Floette-Eternal": {
    ability: "Flower Veil",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 28,
      atk: 0,
      def: 14,
      spa: 15,
      spd: 0,
      spe: 9
    },
    moves: ["Moonblast", "Dazzling Gleam", "Calm Mind", "Protect"],
    items: ["Floettite"]
  },
  "Floette-Mega": {
    ability: "Fairy Aura",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 28,
      atk: 0,
      def: 14,
      spa: 15,
      spd: 0,
      spe: 9
    },
    moves: ["Moonblast", "Dazzling Gleam", "Calm Mind", "Protect"],
    items: ["Floettite"]
  },
  Florges: {
    ability: "Flower Veil",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Moonblast", "Psychic", "Trick", "Protect"],
    items: ["Leftovers"]
  },
  Skiddo: {
    ability: "Sap Sipper",
    nature: "Careful",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Horn Leech", "Facade", "Bulk Up", "Milk Drink"],
    items: ["Eviolite"]
  },
  Gogoat: {
    ability: "Sap Sipper",
    nature: "Careful",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Earthquake", "Horn Leech", "Bulk Up", "Milk Drink"],
    items: ["Leftovers", "Grassy Seed", "Rocky Helmet", "Life Orb", "Lum Berry"]
  },
  Pancham: {
    ability: "Iron Fist",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Brick Break", "Drain Punch", "Protect"],
    items: ["Eviolite"]
  },
  Pangoro: {
    ability: "Iron Fist",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Close Combat", "Earthquake", "Crunch", "Protect"],
    items: ["Choice Scarf"]
  },
  Furfrou: {
    ability: "Fur Coat",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Bite", "Giga Impact", "Last Resort", "Protect"],
    items: ["Choice Scarf"]
  },
  Espurr: {
    ability: "Infiltrator",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 1,
      atk: 0,
      def: 6,
      spa: 32,
      spd: 0,
      spe: 27
    },
    moves: ["Psychic", "Thunderbolt", "Energy Ball", "Dark Pulse"],
    items: ["Eviolite", "Choice Specs", "Leftovers", "Light Clay", "Choice Scarf", "Assault Vest", "King's Rock", "Heavy-Duty Boots", "Life Orb"]
  },
  Meowstic: {
    ability: "Prankster",
    nature: "Calm",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 23,
      spa: 1,
      spd: 9,
      spe: 1
    },
    moves: ["Stored Power", "Charge Beam", "Psych Up", "Rest"],
    items: ["Meowsticite"]
  },
  "Meowstic-F": {
    ability: "Competitive",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 23,
      spa: 1,
      spd: 9,
      spe: 1
    },
    moves: ["Expanding Force", "Dark Pulse", "Trick Room", "Protect"],
    items: ["Meowsticite"]
  },
  "Meowstic-F-Mega": {
    ability: "Trace",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 16,
      spa: 18,
      spd: 0,
      spe: 0
    },
    moves: ["Expanding Force", "Dark Pulse", "Trick Room", "Protect"],
    items: ["Meowsticite"]
  },
  "Meowstic-M-Mega": {
    ability: "Trace",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 23,
      spa: 1,
      spd: 9,
      spe: 1
    },
    moves: ["Stored Power", "Charge Beam", "Psych Up", "Rest"],
    items: ["Meowsticite"]
  },
  Honedge: {
    ability: "No Guard",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Brick Break", "Iron Head", "Protect"],
    items: ["Eviolite"]
  },
  Doublade: {
    ability: "No Guard",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Brick Break", "Iron Head", "Protect"],
    items: ["Eviolite"]
  },
  Aegislash: {
    teraType: "Steel",
    ability: "Stance Change",
    items: ["Focus Sash", "Occa Berry"],
    nature: "Adamant",
    sps: {
      hp: 12,
      atk: 20,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Poltergeist", "Shadow Sneak", "King's Shield"]
  },
  "Aegislash-Blade": {
    ability: "Stance Change",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Iron Head", "Shadow Claw", "Sacred Sword", "Protect"],
    items: ["Sitrus Berry"]
  },
  "Aegislash-Shield": {
    ability: "Stance Change",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Poltergeist", "Iron Head", "King's Shield", "Wide Guard"],
    items: ["Leftovers", "Weakness Policy", "Colbur Berry", "Focus Sash", "Occa Berry", "Spell Tag", "Life Orb", "Kasib Berry", "Choice Band", "Shuca Berry"]
  },
  Spritzee: {
    ability: "Healer",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Disarming Voice", "Moonblast", "Protect"],
    items: ["Eviolite"]
  },
  Aromatisse: {
    ability: "Healer",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Dazzling Gleam", "Moonblast", "Protect", "Ally Switch"],
    items: ["Sitrus Berry"]
  },
  Swirlix: {
    ability: "Sweet Veil",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Draining Kiss", "Fairy Wind", "Protect"],
    items: ["Eviolite"]
  },
  Slurpuff: {
    ability: "Sweet Veil",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Dazzling Gleam", "Play Rough", "Protect", "Calm Mind"],
    items: ["Sitrus Berry"]
  },
  Inkay: {
    ability: "Contrary",
    nature: "Brave",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Superpower", "Psycho Cut", "Knock Off", "Trick Room"],
    items: ["Eviolite"]
  },
  Malamar: {
    ability: "Contrary",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Superpower", "Knock Off", "Protect", "Topsy-Turvy"],
    items: ["Malamarite"]
  },
  "Malamar-Mega": {
    ability: "Contrary",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Superpower", "Knock Off", "Protect", "Topsy-Turvy"],
    items: ["Malamarite"]
  },
  Binacle: {
    ability: "Tough Claws",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Stone Edge", "Surf", "Liquidation", "Protect"],
    items: ["Eviolite"]
  },
  Barbaracle: {
    ability: "Tough Claws",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 26,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 8
    },
    moves: ["Close Combat", "Rock Slide", "Protect", "Shell Smash"],
    items: ["Barbaracite"]
  },
  "Barbaracle-Mega": {
    ability: "Tough Claws",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 26,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 8
    },
    moves: ["Close Combat", "Rock Slide", "Protect", "Shell Smash"],
    items: ["Barbaracite"]
  },
  Skrelp: {
    ability: "Adaptability",
    nature: "Adamant",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Gunk Shot", "Liquidation", "Flip Turn", "Thief"],
    items: ["Eviolite"]
  },
  Dragalge: {
    ability: "Poison Point",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 2,
      def: 25,
      spa: 0,
      spd: 0,
      spe: 7
    },
    moves: ["Sludge Bomb", "Draco Meteor", "Toxic Spikes", "Flip Turn"],
    items: ["Dragalgite", "Leftovers"]
  },
  "Dragalge-Mega": {
    ability: "Regenerator",
    nature: "Modest",
    teraType: "Poison",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Dragon Pulse", "Sludge Bomb", "Hydro Pump", "Protect"],
    items: ["Dragalgite"]
  },
  Clauncher: {
    ability: "Mega Launcher",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Dragon Pulse", "Dark Pulse", "Aura Sphere", "Water Pulse"],
    items: ["Assault Vest", "Choice Specs", "Life Orb"]
  },
  Clawitzer: {
    ability: "Mega Launcher",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Dragon Pulse", "Water Pulse", "Aura Sphere", "U-turn"],
    items: ["Leftovers"]
  },
  Helioptile: {
    ability: "Dry Skin",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Thunder", "Thunderbolt", "Protect"],
    items: ["Eviolite"]
  },
  Heliolisk: {
    ability: "Solar Power",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Thunderbolt", "Focus Blast", "Volt Switch", "Protect"],
    items: ["Choice Scarf"]
  },
  Tyrunt: {
    ability: "Strong Jaw",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Meteor Beam", "Outrage", "Protect"],
    items: ["Eviolite"]
  },
  Tyrantrum: {
    ability: "Strong Jaw",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Stone Edge", "Close Combat", "Earthquake", "Protect"],
    items: ["Choice Scarf"]
  },
  Amaura: {
    ability: "Refrigerate",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Blizzard", "Meteor Beam", "Protect"],
    items: ["Eviolite"]
  },
  Aurorus: {
    ability: "Snow Warning",
    nature: "Quiet",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Blizzard", "Earth Power", "Ancient Power", "Protect"],
    items: ["Life Orb", "Light Clay", "Chople Berry", "Babiri Berry"]
  },
  Sylveon: {
    ability: "Pixilate",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Hyper Beam", "Hyper Voice", "Quick Attack", "Detect"],
    items: ["Fairy Feather", "Choice Specs", "Life Orb", "Leftovers"]
  },
  Hawlucha: {
    ability: "Mold Breaker",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Stone Edge", "Entrainment", "Protect"],
    items: ["Hawluchanite"]
  },
  "Hawlucha-Mega": {
    ability: "No Guard",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Stone Edge", "Entrainment", "Protect"],
    items: ["Hawluchanite"]
  },
  Dedenne: {
    teraType: "Electric",
    ability: "Pickup",
    items: ["Sitrus Berry"],
    nature: "Timid",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Volt Switch", "Super Fang", "Grass Knot"]
  },
  Carbink: {
    ability: "Clear Body",
    nature: "Quiet",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Trick Room", "Power Gem", "Meteor Beam", "Moonblast"],
    items: ["Power Herb"]
  },
  Goomy: {
    ability: "Sap Sipper",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 6,
      atk: 0,
      def: 0,
      spa: 30,
      spd: 30,
      spe: 0
    },
    moves: ["Thunderbolt", "Sludge Bomb", "Dragon Pulse", "Chilling Water"],
    items: ["Eviolite", "Leftovers", "Life Orb", "Focus Sash", "Assault Vest"]
  },
  Sliggoo: {
    ability: "Sap Sipper",
    nature: "Calm",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Draco Meteor", "Acid Armor", "Toxic", "Rest"],
    items: ["Eviolite"]
  },
  "Sliggoo-Hisui": {
    ability: "Sap Sipper",
    nature: "Calm",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Sludge Bomb", "Flash Cannon", "Rest", "Sleep Talk"],
    items: ["Eviolite"]
  },
  Goodra: {
    ability: "Sap Sipper",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Draco Meteor", "Fire Blast", "Sludge Wave", "Hydro Pump"],
    items: ["Leftovers"]
  },
  "Goodra-Hisui": {
    ability: "Shell Armor",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Body Press", "Flash Cannon", "Protect", "Shelter"],
    items: ["Leftovers", "Chople Berry", "Grassy Seed", "Sitrus Berry", "Bright Powder"]
  },
  Klefki: {
    ability: "Prankster",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Light Screen", "Rain Dance", "Reflect"],
    items: ["Light Clay", "Focus Sash", "Sitrus Berry", "Occa Berry"]
  },
  Phantump: {
    ability: "Natural Cure",
    nature: "Careful",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 5,
      def: 27,
      spa: 0,
      spd: 25,
      spe: 7
    },
    moves: ["Poltergeist", "Horn Leech", "Sucker Punch", "Will-O-Wisp"],
    items: ["Eviolite", "Oran Berry"]
  },
  Trevenant: {
    ability: "Harvest",
    nature: "Sassy",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Sucker Punch", "Horn Leech", "Trick Room", "Forest's Curse"],
    items: ["Sitrus Berry"]
  },
  Pumpkaboo: {
    ability: "Pickup",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bullet Seed", "Power Whip", "Seed Bomb", "Protect"],
    items: ["Eviolite"]
  },
  "Pumpkaboo-Large": {
    ability: "Pickup",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Astonish", "Bullet Seed", "Explosion", "Protect"],
    items: ["Eviolite"]
  },
  "Pumpkaboo-Small": {
    ability: "Pickup",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Astonish", "Bullet Seed", "Explosion", "Protect"],
    items: ["Eviolite"]
  },
  "Pumpkaboo-Super": {
    ability: "Pickup",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Astonish", "Bullet Seed", "Explosion", "Protect"],
    items: ["Eviolite"]
  },
  Gourgeist: {
    ability: "Frisk",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Shadow Ball", "Seed Bomb", "Protect", "Trick-or-Treat"],
    items: ["Sitrus Berry"]
  },
  "Gourgeist-Large": {
    ability: "Frisk",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Shadow Ball", "Seed Bomb", "Protect", "Trick-or-Treat"],
    items: ["Sitrus Berry"]
  },
  "Gourgeist-Small": {
    ability: "Frisk",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Shadow Ball", "Seed Bomb", "Protect", "Trick-or-Treat"],
    items: ["Sitrus Berry"]
  },
  "Gourgeist-Super": {
    ability: "Frisk",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 2
    },
    moves: ["Shadow Ball", "Seed Bomb", "Protect", "Trick-or-Treat"],
    items: ["Sitrus Berry"]
  },
  Bergmite: {
    ability: "Sturdy",
    nature: "Impish",
    teraType: "Steel",
    sps: {
      hp: 10,
      atk: 26,
      def: 30,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Stone Edge", "Avalanche", "Rapid Spin", "Recover"],
    items: ["Eviolite", "Heavy-Duty Boots", "Quick Claw", "Leftovers", "Light Clay"]
  },
  Avalugg: {
    ability: "Sturdy",
    nature: "Impish",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Iron Defense", "Body Press", "Recover", "Icicle Crash"],
    items: ["Leftovers"]
  },
  "Avalugg-Hisui": {
    ability: "Strong Jaw",
    nature: "Adamant",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Mountain Gale", "Stone Edge", "Earthquake", "Heavy Slam"],
    items: ["Leftovers"]
  },
  Noibat: {
    ability: "Infiltrator",
    nature: "Modest",
    teraType: "Flying",
    sps: {
      hp: 6,
      atk: 0,
      def: 0,
      spa: 30,
      spd: 0,
      spe: 30
    },
    moves: ["Draco Meteor", "Heat Wave", "Air Slash", "U-turn"],
    items: ["Choice Scarf", "Heavy-Duty Boots", "Eviolite", "Focus Sash", "Choice Specs", "Throat Spray", "Petaya Berry", "Shell Bell", "Life Orb", "Liechi Berry"]
  },
  Noivern: {
    ability: "Telepathy",
    nature: "Timid",
    teraType: "Flying",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Air Slash", "Tailwind", "Protect"],
    items: ["Focus Sash"]
  },
  Xerneas: {
    ability: "Fairy Aura",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Moonblast", "Play Rough", "Protect"],
    items: ["Leftovers"]
  },
  Yveltal: {
    ability: "Dark Aura",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Dark Pulse", "Dream Eater", "Protect"],
    items: ["Leftovers"]
  },
  Zygarde: {
    ability: "Aura Break",
    nature: "Jolly",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Body Slam", "Outrage", "Protect"],
    items: ["Leftovers"]
  },
  "Zygarde-10%": {
    ability: "Aura Break",
    nature: "Jolly",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bind", "Dig", "Outrage", "Protect"],
    items: ["Leftovers"]
  },
  "Zygarde-Complete": {
    ability: "Power Construct",
    nature: "Jolly",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bind", "Bite", "Outrage", "Protect"],
    items: ["Leftovers"]
  },
  "Zygarde-Mega": {
    ability: "Power Construct",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Earth Power", "Dragon Pulse", "Protect"],
    items: ["Zygardite"]
  },
  Diancie: {
    ability: "Clear Body",
    nature: "Careful",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Stealth Rock", "Encore", "Diamond Storm", "Body Press"],
    items: ["Leftovers"]
  },
  "Diancie-Mega": {
    ability: "Magic Bounce",
    nature: "Careful",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Stealth Rock", "Encore", "Diamond Storm", "Body Press"],
    items: ["Diancite"]
  },
  Hoopa: {
    ability: "Magician",
    nature: "Timid",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Psyshock", "Shadow Ball", "Focus Blast", "Trick"],
    items: ["Choice Specs"]
  },
  "Hoopa-Unbound": {
    ability: "Magician",
    nature: "Quiet",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 20,
      spa: 13,
      spd: 0,
      spe: 0
    },
    moves: ["Knock Off", "Psychic Noise", "Drain Punch", "Thunderbolt"],
    items: ["Assault Vest"]
  },
  Volcanion: {
    ability: "Water Absorb",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Steam Eruption", "Flamethrower", "Earth Power", "Tera Blast"],
    items: ["Choice Specs"]
  },
  Rowlet: {
    ability: "Overgrow",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Brave Bird", "Leaf Blade", "Sucker Punch", "Swords Dance"],
    items: ["Life Orb"]
  },
  Dartrix: {
    ability: "Overgrow",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Brave Bird", "Knock Off", "Seed Bomb", "Sucker Punch"],
    items: ["Eviolite"]
  },
  Decidueye: {
    ability: "Long Reach",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Swords Dance", "Spirit Shackle", "Leaf Blade", "Shadow Sneak"],
    items: ["Spell Tag"]
  },
  "Decidueye-Hisui": {
    ability: "Scrappy",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Leaf Blade", "Triple Arrows", "Shadow Sneak", "Protect"],
    items: ["Scope Lens", "Assault Vest", "Focus Sash", "Weakness Policy"]
  },
  Litten: {
    ability: "Intimidate",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flare Blitz", "Leech Life", "Trailblaze", "Swords Dance"],
    items: ["Eviolite"]
  },
  Torracat: {
    ability: "Intimidate",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 30,
      atk: 0,
      def: 8,
      spa: 1,
      spd: 16,
      spe: 11
    },
    moves: ["Fake Out", "Will-O-Wisp", "Parting Shot", "Overheat"],
    items: ["Eviolite"]
  },
  Incineroar: {
    ability: "Intimidate",
    nature: "Careful",
    teraType: "Fire",
    sps: {
      hp: 31,
      atk: 0,
      def: 15,
      spa: 0,
      spd: 20,
      spe: 0
    },
    moves: ["Flare Blitz", "Throat Chop", "Fake Out", "Parting Shot"],
    items: ["Sitrus Berry", "Chople Berry", "Assault Vest", "Charcoal", "Mirror Herb", "White Herb", "Passho Berry", "Rocky Helmet"]
  },
  Popplio: {
    ability: "Liquid Voice",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Moonblast", "Ice Beam", "Hyper Voice", "Draining Kiss"],
    items: ["Eviolite", "Salac Berry", "Choice Specs", "Throat Spray", "Leftovers"]
  },
  Brionne: {
    ability: "Liquid Voice",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 1,
      spd: 0,
      spe: 0
    },
    moves: ["Draining Kiss", "Whirlpool", "Perish Song", "Protect"],
    items: ["Eviolite"]
  },
  Primarina: {
    ability: "Liquid Voice",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 21,
      atk: 0,
      def: 24,
      spa: 5,
      spd: 0,
      spe: 16
    },
    moves: ["Moonblast", "Hyper Voice", "Calm Mind", "Protect"],
    items: ["Leftovers", "Life Orb", "Sitrus Berry", "Grassy Seed", "Choice Specs", "Assault Vest", "Mystic Water"]
  },
  Pikipek: {
    ability: "Skill Link",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["U-turn", "Acrobatics", "Bullet Seed", "Swords Dance"],
    items: ["Focus Sash", "Eviolite", "Muscle Band", "Life Orb", "Charti Berry", "King's Rock"]
  },
  Trumbeak: {
    ability: "Skill Link",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Brave Bird", "Boomburst", "Bullet Seed", "Protect"],
    items: ["Eviolite"]
  },
  Toucannon: {
    teraType: "Normal",
    ability: "Keen Eye",
    items: ["Choice Scarf"],
    nature: "Adamant",
    sps: {
      hp: 32,
      atk: 2,
      def: 5,
      spa: 0,
      spd: 26,
      spe: 1
    },
    moves: ["Beak Blast", "U-turn", "Protect", "Tailwind"]
  },
  Yungoos: {
    ability: "Adaptability",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 25,
      def: 15,
      spa: 0,
      spd: 25,
      spe: 0
    },
    moves: ["Psychic Fangs", "Trailblaze", "Protect"],
    items: ["Eviolite", "Silk Scarf", "Black Glasses", "Choice Scarf", "Focus Sash"]
  },
  Gumshoos: {
    ability: "Stakeout",
    nature: "Brave",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Double-Edge", "Earthquake", "U-turn", "Knock Off"],
    items: ["Choice Band", "Silk Scarf"]
  },
  Grubbin: {
    ability: "Swarm",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 17,
      atk: 18,
      def: 15,
      spa: 0,
      spd: 15,
      spe: 1
    },
    moves: ["Facade", "X-Scissor", "Lunge", "Protect"],
    items: ["Eviolite"]
  },
  Charjabug: {
    ability: "Battery",
    nature: "Modest",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 2,
      spe: 0
    },
    moves: ["Electroweb", "Struggle Bug", "Protect", "Thunder Wave"],
    items: ["Eviolite"]
  },
  Vikavolt: {
    ability: "Levitate",
    nature: "Quiet",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Bug Buzz", "Thunderbolt", "Discharge", "Protect"],
    items: ["Life Orb"]
  },
  Crabrawler: {
    ability: "Iron Fist",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Drain Punch", "Ice Punch", "Knock Off"],
    items: ["Eviolite"]
  },
  Crabominable: {
    ability: "Hyper Cutter",
    nature: "Brave",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Ice Hammer", "Drain Punch", "Mach Punch", "Protect"],
    items: ["Crabominite"]
  },
  "Crabominable-Mega": {
    ability: "Iron Fist",
    nature: "Brave",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Ice Hammer", "Drain Punch", "Mach Punch", "Protect"],
    items: ["Crabominite"]
  },
  Oricorio: {
    ability: "Dancer",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 4,
      spa: 0,
      spd: 0,
      spe: 29
    },
    moves: ["Quiver Dance", "Hurricane", "Revelation Dance", "Roost"],
    items: ["Heavy-Duty Boots"]
  },
  "Oricorio-Pa'u": {
    ability: "Dancer",
    nature: "Timid",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Quiver Dance", "Hurricane", "Revelation Dance", "Roost"],
    items: ["Heavy-Duty Boots"]
  },
  "Oricorio-Pom-Pom": {
    ability: "Dancer",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Quiver Dance", "Revelation Dance", "Hurricane", "Roost"],
    items: ["Heavy-Duty Boots"]
  },
  "Oricorio-Sensu": {
    ability: "Dancer",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 2,
      def: 3,
      spa: 0,
      spd: 0,
      spe: 29
    },
    moves: ["Quiver Dance", "Air Slash", "Taunt", "Roost"],
    items: ["Heavy-Duty Boots"]
  },
  Cutiefly: {
    ability: "Shield Dust",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 32
    },
    moves: ["Moonblast", "U-turn", "Sticky Web", "Stun Spore"],
    items: ["Focus Sash"]
  },
  Ribombee: {
    ability: "Shield Dust",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Moonblast", "Tailwind", "Fake Tears", "Protect"],
    items: ["Focus Sash"]
  },
  Rockruff: {
    ability: "Keen Eye",
    nature: "Hardy",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Stone Edge", "Rock Slide", "Rock Tomb", "Stealth Rock"],
    items: ["Quick Claw", "Choice Scarf", "Eviolite", "Life Orb", "Focus Sash", "Leftovers", "Heavy-Duty Boots", "Choice Band"]
  },
  "Rockruff-Dusk": {
    ability: "Own Tempo",
    nature: "Hardy",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Stone Edge", "Rock Slide", "Rock Tomb", "Stealth Rock"],
    items: ["Quick Claw", "Choice Scarf", "Eviolite", "Life Orb", "Focus Sash", "Leftovers", "Heavy-Duty Boots", "Choice Band"]
  },
  Lycanroc: {
    ability: "Sand Rush",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Close Combat", "Psychic Fangs", "Rock Slide", "Protect"],
    items: ["Focus Sash"]
  },
  "Lycanroc-Dusk": {
    ability: "Tough Claws",
    nature: "Adamant",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Rock Slide", "Accelerock", "Protect"],
    items: ["Focus Sash", "Hard Stone"]
  },
  "Lycanroc-Midnight": {
    ability: "No Guard",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Stone Edge", "Close Combat", "Sucker Punch", "Outrage"],
    items: ["Choice Scarf"]
  },
  Wishiwashi: {
    ability: "Schooling",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Brine", "Hydro Pump", "Muddy Water", "Protect"],
    items: ["Leftovers"]
  },
  "Wishiwashi-School": {
    ability: "Schooling",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Brine", "Hidden Power", "Hydro Pump", "Protect"],
    items: ["Leftovers"]
  },
  Mareanie: {
    ability: "Regenerator",
    nature: "Bold",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Sludge Bomb", "Surf", "Ice Beam", "Recover"],
    items: ["Eviolite", "Eject Button"]
  },
  Toxapex: {
    ability: "Regenerator",
    nature: "Bold",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 0,
      def: 18,
      spa: 0,
      spd: 16,
      spe: 0
    },
    moves: ["Infestation", "Baneful Bunker", "Toxic", "Wide Guard"],
    items: ["Leftovers", "Sitrus Berry"]
  },
  Mudbray: {
    ability: "Stamina",
    nature: "Impish",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Stone Edge", "Stealth Rock", "Roar"],
    items: ["Eviolite", "Choice Scarf"]
  },
  Mudsdale: {
    ability: "Inner Focus",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["High Horsepower", "Rock Slide", "Heavy Slam", "Protect"],
    items: ["Life Orb", "Assault Vest", "Leftovers"]
  },
  Dewpider: {
    ability: "Water Bubble",
    nature: "Quiet",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Hydro Pump", "Ice Beam", "Surf", "Bug Buzz"],
    items: ["Life Orb", "Choice Scarf"]
  },
  Araquanid: {
    ability: "Water Bubble",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Liquidation", "Leech Life", "Mirror Coat", "Wide Guard"],
    items: ["Mystic Water", "Sitrus Berry", "Leftovers", "Assault Vest", "Choice Band", "Life Orb", "Bright Powder", "Adrenaline Orb"]
  },
  Fomantis: {
    ability: "Contrary",
    nature: "Hardy",
    teraType: "Grass",
    sps: {
      hp: 15,
      atk: 20,
      def: 20,
      spa: 5,
      spd: 6,
      spe: 0
    },
    moves: ["Leaf Storm", "Superpower", "Leech Life", "Synthesis"],
    items: ["Eviolite", "Leftovers", "Choice Scarf", "Heavy-Duty Boots", "Focus Sash", "Loaded Dice", "Chesto Berry", "Shell Bell", "Blunder Policy", "Life Orb", "Power Herb", "White Herb"]
  },
  Lurantis: {
    ability: "Contrary",
    nature: "Sassy",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Leaf Storm", "Superpower", "Synthesis", "Defog"],
    items: ["Heavy-Duty Boots"]
  },
  Morelull: {
    ability: "Illuminate",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Dazzling Gleam", "Draining Kiss", "Protect"],
    items: ["Eviolite"]
  },
  Shiinotic: {
    ability: "Illuminate",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Dazzling Gleam", "Solar Beam", "Protect"],
    items: ["Leftovers"]
  },
  Salandit: {
    ability: "Corrosion",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Fire Blast", "Sludge Wave", "Flamethrower", "Nasty Plot"],
    items: ["Air Balloon", "Oran Berry", "Eject Pack"]
  },
  Salazzle: {
    ability: "Oblivious",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Overheat", "Sludge Bomb", "Fake Out", "Fling"],
    items: ["King's Rock"]
  },
  Stufful: {
    ability: "Fluffy",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Double-Edge", "Focus Blast", "Mega Kick", "Protect"],
    items: ["Eviolite"]
  },
  Bewear: {
    ability: "Fluffy",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bind", "Giga Impact", "Close Combat", "Protect"],
    items: ["Leftovers"]
  },
  Bounsweet: {
    ability: "Leaf Guard",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Leaf Storm", "Play Rough", "Seed Bomb", "Rapid Spin"],
    items: ["Eviolite", "Choice Scarf", "Heat Rock", "Leftovers", "Ability Shield"]
  },
  Steenee: {
    ability: "Oblivious",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 21,
      def: 22,
      spa: 0,
      spd: 22,
      spe: 0
    },
    moves: ["Petal Blizzard", "Seed Bomb", "Triple Axel", "Protect"],
    items: ["Eviolite"]
  },
  Tsareena: {
    ability: "Queenly Majesty",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Power Whip", "Zen Headbutt", "Low Sweep", "Triple Axel"],
    items: ["Choice Scarf", "Wide Lens", "Assault Vest", "Scope Lens", "Choice Band", "Sitrus Berry", "Life Orb"]
  },
  Comfey: {
    ability: "Triage",
    nature: "Bold",
    teraType: "Poison",
    sps: {
      hp: 30,
      atk: 0,
      def: 20,
      spa: 5,
      spd: 8,
      spe: 3
    },
    moves: ["Floral Healing", "Draining Kiss", "Trick Room", "Protect"],
    items: ["Leftovers"]
  },
  Oranguru: {
    ability: "Inner Focus",
    nature: "Bold",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Foul Play", "Psychic", "Instruct", "Trick Room"],
    items: ["Sitrus Berry", "Mental Herb", "Leftovers", "Colbur Berry", "Focus Band", "Chople Berry"]
  },
  Passimian: {
    ability: "Defiant",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Knock Off", "U-turn", "Earthquake"],
    items: ["Choice Scarf"]
  },
  Wimpod: {
    ability: "Wimp Out",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Facade", "Waterfall", "Surf", "Protect"],
    items: ["Eviolite"]
  },
  Golisopod: {
    ability: "Emergency Exit",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Iron Head", "Leech Life", "Sucker Punch", "Protect"],
    items: ["Golisopite"]
  },
  "Golisopod-Mega": {
    ability: "Tough Claws",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Iron Head", "Leech Life", "Sucker Punch", "Protect"],
    items: ["Golisopite"]
  },
  Sandygast: {
    ability: "Water Compaction",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Shadow Ball", "Scorching Sands", "Shore Up", "Stealth Rock"],
    items: ["Eviolite"]
  },
  Palossand: {
    ability: "Water Compaction",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Stealth Rock", "Scorching Sands", "Shadow Ball", "Shore Up"],
    items: ["Heavy-Duty Boots"]
  },
  Pyukumuku: {
    ability: "Innards Out",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Counter", "Mirror Coat", "Rain Dance", "Protect"],
    items: ["Leftovers"]
  },
  "Type: Null": {
    ability: "Battle Armor",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Hidden Power", "Razor Wind", "Protect"],
    items: ["Eviolite"]
  },
  Silvally: {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Flamethrower", "Hyper Beam", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Bug": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Dark": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Dragon": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Electric": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Fairy": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Fighting": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Fire": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Flying": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Flying",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Ghost": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Grass": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Ground": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Ice": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Ice",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Poison": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Psychic": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Rock": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Steel": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  "Silvally-Water": {
    ability: "RKS System",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Air Slash", "Draco Meteor", "Flamethrower", "Protect"],
    items: ["Leftovers"]
  },
  Minior: {
    ability: "Shields Down",
    nature: "Adamant",
    teraType: "Flying",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Shell Smash", "Acrobatics", "Earthquake", "Stone Edge"],
    items: ["White Herb"]
  },
  "Minior-Meteor": {
    ability: "Shields Down",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Charge Beam", "Dazzling Gleam", "Protect"],
    items: ["Leftovers"]
  },
  Komala: {
    ability: "Comatose",
    nature: "Careful",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Rapid Spin", "Knock Off", "U-turn", "Body Slam"],
    items: ["Assault Vest"]
  },
  Turtonator: {
    ability: "Shell Armor",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Burning Jealousy", "Shell Trap", "Overheat", "Protect"],
    items: ["Leftovers"]
  },
  Togedemaru: {
    ability: "Iron Barbs",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Bounce", "Steel Roller", "Protect"],
    items: ["Leftovers"]
  },
  Mimikyu: {
    ability: "Disguise",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Play Rough", "Shadow Sneak", "Protect", "Swords Dance"],
    items: ["Life Orb", "Babiri Berry", "Mental Herb", "Fairy Feather", "Bright Powder", "Sitrus Berry", "Lum Berry", "Expert Belt"]
  },
  "Mimikyu-Busted": {
    ability: "Disguise",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Astonish", "Covet", "Play Rough", "Protect"],
    items: ["Leftovers"]
  },
  Bruxish: {
    ability: "Dazzling",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Wave Crash", "Ice Fang", "Poison Fang", "Aqua Jet"],
    items: ["Covert Cloak", "Eject Button"]
  },
  Drampa: {
    ability: "Cloud Nine",
    nature: "Quiet",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Earth Power", "Flamethrower", "Dragon Pulse", "Protect"],
    items: ["Life Orb", "Choice Specs", "Quick Claw"]
  },
  "Drampa-Mega": {
    ability: "Berserk",
    nature: "Quiet",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Hyper Voice", "Flamethrower", "Earth Power", "Protect"],
    items: ["Drampanite"]
  },
  Dhelmise: {
    ability: "Steelworker",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Anchor Shot", "Assurance", "Solar Blade", "Protect"],
    items: ["Leftovers"]
  },
  "Jangmo-o": {
    ability: "Marvel Scale",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 6,
      atk: 0,
      def: 0,
      spa: 30,
      spd: 30,
      spe: 0
    },
    moves: ["Draco Meteor", "Tera Blast", "Dragon Pulse", "Protect"],
    items: ["Eviolite"]
  },
  "Hakamo-o": {
    ability: "Bulletproof",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Drain Punch", "Scale Shot", "Swords Dance", "Substitute"],
    items: ["Eviolite"]
  },
  "Kommo-o": {
    ability: "Soundproof",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Clanging Scales", "Aura Sphere", "Clangorous Soul", "Protect"],
    items: ["Leftovers", "Dragon Fang", "Life Orb", "Sitrus Berry", "Electric Seed"]
  },
  "Tapu Koko": {
    ability: "Electric Surge",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Acrobatics", "Assurance", "Wild Charge", "Protect"],
    items: ["Leftovers"]
  },
  "Tapu Lele": {
    ability: "Psychic Surge",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Confusion", "Dazzling Gleam", "Future Sight", "Protect"],
    items: ["Leftovers"]
  },
  "Tapu Bulu": {
    ability: "Grassy Surge",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Brick Break", "Brutal Swing", "Bullet Seed", "Protect"],
    items: ["Leftovers"]
  },
  "Tapu Fini": {
    ability: "Misty Surge",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Brine", "Dazzling Gleam", "Protect"],
    items: ["Leftovers"]
  },
  Cosmog: {
    ability: "Unaware",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Splash"],
    items: ["Focus Sash", "Leftovers"]
  },
  Cosmoem: {
    ability: "Sturdy",
    nature: "Calm",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 24,
      spa: 0,
      spd: 9,
      spe: 0
    },
    moves: ["Cosmic Power"],
    items: ["Eviolite", "Rocky Helmet", "Leftovers"]
  },
  Solgaleo: {
    ability: "Regenerator",
    nature: "Careful",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Steel Beam", "Future Sight", "Sunsteel Strike", "Protect"],
    items: ["Choice Scarf"]
  },
  Lunala: {
    ability: "Shadow Shield",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 30,
      atk: 0,
      def: 5,
      spa: 29,
      spd: 2,
      spe: 0
    },
    moves: ["Moongeist Beam", "Moonblast", "Trick Room", "Wide Guard"],
    items: ["Electric Seed", "Power Herb", "Leftovers"]
  },
  Nihilego: {
    ability: "Beast Boost",
    nature: "Timid",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid", "Acid Spray", "Meteor Beam", "Protect"],
    items: ["Leftovers"]
  },
  Buzzwole: {
    ability: "Beast Boost",
    nature: "Jolly",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Bounce", "Brick Break", "Protect"],
    items: ["Leftovers"]
  },
  Pheromosa: {
    ability: "Beast Boost",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Blizzard", "Bug Buzz", "Focus Blast", "Protect"],
    items: ["Leftovers"]
  },
  Xurkitree: {
    ability: "Beast Boost",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dazzling Gleam", "Discharge", "Zap Cannon", "Protect"],
    items: ["Leftovers"]
  },
  Celesteela: {
    ability: "Beast Boost",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Air Slash", "Energy Ball", "Protect"],
    items: ["Leftovers"]
  },
  Kartana: {
    ability: "Beast Boost",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Brick Break", "Cut", "Protect"],
    items: ["Leftovers"]
  },
  Guzzlord: {
    ability: "Beast Boost",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Body Press", "Body Slam", "Protect"],
    items: ["Leftovers"]
  },
  Necrozma: {
    ability: "Prism Armor",
    nature: "Jolly",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Dragon Dance", "Photon Geyser", "Earthquake", "X-Scissor"],
    items: ["Lum Berry"]
  },
  "Necrozma-Dawn-Wings": {
    ability: "Prism Armor",
    nature: "Quiet",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Moongeist Beam", "Expanding Force", "Meteor Beam", "Trick Room"],
    items: ["Power Herb"]
  },
  "Necrozma-Dusk-Mane": {
    ability: "Prism Armor",
    nature: "Impish",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 26,
      spa: 0,
      spd: 0,
      spe: 7
    },
    moves: ["Dragon Dance", "Sunsteel Strike", "Knock Off", "Morning Sun"],
    items: ["Heavy-Duty Boots"]
  },
  "Necrozma-Ultra": {
    ability: "Neuroforce",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Round", "Prismatic Laser", "Photon Geyser", "Protect"],
    items: ["Leftovers"]
  },
  Magearna: {
    ability: "Soul-Heart",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Flash Cannon", "Trick Room", "Protect"],
    items: ["Safety Goggles", "Covert Cloak", "Mental Herb", "Fairy Feather", "Life Orb", "Leftovers", "Assault Vest", "Sitrus Berry", "Pixie Plate"]
  },
  "Magearna-Mega": {
    ability: "Soul-Heart",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Steel Beam", "Fleur Cannon", "Misty Explosion", "Protect"],
    items: ["Magearnite"]
  },
  "Magearna-Original": {
    ability: "Soul-Heart",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Aura Sphere", "Aurora Beam", "Charge Beam", "Protect"],
    items: ["Leftovers"]
  },
  "Magearna-Original-Mega": {
    ability: "Soul-Heart",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Fleur Cannon", "Dazzling Gleam", "Flash Cannon", "Protect"],
    items: ["Magearnite"]
  },
  Marshadow: {
    ability: "Technician",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Blaze Kick", "Close Combat", "Phantom Force", "Protect"],
    items: ["Leftovers"]
  },
  Poipole: {
    ability: "Beast Boost",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid", "Dragon Pulse", "Sludge Wave", "Protect"],
    items: ["Eviolite"]
  },
  Naganadel: {
    ability: "Beast Boost",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Acid", "Air Cutter", "Air Slash", "Protect"],
    items: ["Leftovers"]
  },
  Stakataka: {
    ability: "Beast Boost",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Press", "Steel Roller", "Stone Edge", "Protect"],
    items: ["Leftovers"]
  },
  Blacephalon: {
    ability: "Beast Boost",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Ember", "Expanding Force", "Protect"],
    items: ["Leftovers"]
  },
  Zeraora: {
    ability: "Volt Absorb",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Plasma Fists", "Wild Charge", "Protect"],
    items: ["Leftovers"]
  },
  "Zeraora-Mega": {
    ability: "Volt Absorb",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Plasma Fists", "Wild Charge", "Close Combat", "Protect"],
    items: ["Zeraorite"]
  },
  Meltan: {
    ability: "Magnet Pull",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Facade", "Headbutt", "Iron Head", "Protect"],
    items: ["Leftovers"]
  },
  Melmetal: {
    ability: "Iron Fist",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Brick Break", "Iron Head", "Protect"],
    items: ["Leftovers"]
  },
  Grookey: {
    ability: "Grassy Surge",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 30,
      def: 5,
      spa: 0,
      spd: 0,
      spe: 30
    },
    moves: ["Wood Hammer", "U-turn", "Knock Off", "Grassy Glide"],
    items: ["Eviolite", "Grassy Seed", "Life Orb"]
  },
  Thwackey: {
    ability: "Grassy Surge",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 1
    },
    moves: ["Wood Hammer", "Grassy Glide", "U-turn", "Knock Off"],
    items: ["Terrain Extender"]
  },
  Rillaboom: {
    ability: "Grassy Surge",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 15,
      def: 0,
      spa: 0,
      spd: 6,
      spe: 13
    },
    moves: ["Wood Hammer", "High Horsepower", "Grassy Glide", "Fake Out"],
    items: ["Assault Vest", "Life Orb", "Miracle Seed"]
  },
  Scorbunny: {
    ability: "Blaze",
    nature: "Hardy",
    teraType: "Fire",
    sps: {
      hp: 17,
      atk: 9,
      def: 9,
      spa: 16,
      spd: 2,
      spe: 13
    },
    moves: ["High Jump Kick", "Gunk Shot", "Fire Blast", "Quick Attack"],
    items: ["Power Herb"]
  },
  Raboot: {
    ability: "Libero",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["High Jump Kick", "Flare Blitz", "Gunk Shot", "U-turn"],
    items: ["Choice Band", "Heavy-Duty Boots"]
  },
  Cinderace: {
    ability: "Libero",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Pyro Ball", "Sucker Punch", "U-turn", "Low Kick"],
    items: ["Choice Band", "Life Orb", "Choice Scarf"]
  },
  Sobble: {
    ability: "Sniper",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 0,
      def: 15,
      spa: 25,
      spd: 25,
      spe: 0
    },
    moves: ["Hydro Pump", "Surf", "Tera Blast", "U-turn"],
    items: ["Eviolite", "Choice Band"]
  },
  Drizzile: {
    ability: "Torrent",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Chilling Water", "Hydro Pump", "Water Pledge", "Protect"],
    items: ["Eviolite"]
  },
  Inteleon: {
    ability: "Sniper",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ice Beam", "Snipe Shot", "Dark Pulse", "Protect"],
    items: ["Scope Lens", "Focus Sash", "Choice Scarf"]
  },
  Skwovet: {
    ability: "Cheek Pouch",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 6,
      atk: 30,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 30
    },
    moves: ["Body Slam", "Seed Bomb", "Thief", "Belly Drum"],
    items: ["Salac Berry", "Oran Berry", "Aguav Berry"]
  },
  Greedent: {
    ability: "Cheek Pouch",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 1
    },
    moves: ["Earthquake", "Body Slam", "Crunch", "Belly Drum"],
    items: ["Sitrus Berry"]
  },
  Rookidee: {
    ability: "Unnerve",
    nature: "Careful",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Brave Bird", "U-turn", "Roost", "Tailwind"],
    items: ["Eviolite", "Leftovers", "Heavy-Duty Boots"]
  },
  Corvisquire: {
    ability: "Big Pecks",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Power Trip", "Roost", "Agility", "Hone Claws"],
    items: ["Eviolite"]
  },
  Corviknight: {
    ability: "Mirror Armor",
    nature: "Impish",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Brave Bird", "Bulk Up", "Roost", "Tailwind"],
    items: ["Leftovers", "Sitrus Berry", "Psychic Seed", "Rocky Helmet", "Assault Vest", "Occa Berry", "Grassy Seed"]
  },
  Blipbug: {
    ability: "Swarm",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Infestation", "Struggle Bug", "Sticky Web", "Recover"],
    items: ["Eviolite"]
  },
  Dottler: {
    ability: "Swarm",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Buzz", "Confusion", "Energy Ball", "Protect"],
    items: ["Eviolite"]
  },
  Orbeetle: {
    ability: "Swarm",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Bug Buzz", "Confusion", "Energy Ball", "Protect"],
    items: ["Leftovers"]
  },
  Nickit: {
    ability: "Run Away",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Mud Shot", "Snarl", "Dark Pulse", "Protect"],
    items: ["Eviolite"]
  },
  Thievul: {
    ability: "Run Away",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Dark Pulse", "Snarl", "Crunch", "Protect"],
    items: ["Leftovers"]
  },
  Gossifleur: {
    ability: "Cotton Down",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Energy Ball", "Giga Drain", "Grass Knot", "Protect"],
    items: ["Eviolite"]
  },
  Eldegoss: {
    ability: "Cotton Down",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Energy Ball", "Giga Drain", "Grass Knot", "Protect"],
    items: ["Leftovers"]
  },
  Wooloo: {
    ability: "Fluffy",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Electro Ball", "Round", "Snore", "Protect"],
    items: ["Eviolite"]
  },
  Dubwool: {
    ability: "Fluffy",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Press", "Body Slam", "Bounce", "Protect"],
    items: ["Leftovers"]
  },
  Chewtle: {
    ability: "Strong Jaw",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Shell Smash", "Liquidation", "Crunch", "Ice Fang"],
    items: ["Eviolite"]
  },
  Drednaw: {
    ability: "Strong Jaw",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Shell Smash", "Liquidation", "Stone Edge", "Crunch"],
    items: ["White Herb"]
  },
  Yamper: {
    ability: "Ball Fetch",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Crunch", "Dig", "Protect"],
    items: ["Eviolite"]
  },
  Boltund: {
    ability: "Strong Jaw",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Electro Ball", "Hyper Beam", "Hyper Voice", "Protect"],
    items: ["Leftovers"]
  },
  Rolycoly: {
    ability: "Steam Engine",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 25,
      def: 15,
      spa: 0,
      spd: 25,
      spe: 0
    },
    moves: ["Explosion", "Temper Flare", "Rock Blast", "Will-O-Wisp"],
    items: ["Focus Sash"]
  },
  Carkol: {
    ability: "Flame Body",
    nature: "Relaxed",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 2,
      def: 32,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Flamethrower", "Rapid Spin", "Rock Blast", "Spikes"],
    items: ["Heavy-Duty Boots", "Power Herb", "Eviolite"]
  },
  Coalossal: {
    ability: "Flame Body",
    nature: "Bold",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flamethrower", "Power Gem", "Rapid Spin", "Stealth Rock"],
    items: ["Heavy-Duty Boots"]
  },
  Applin: {
    ability: "Ripen",
    nature: "Sassy",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Astonish"],
    items: ["Eviolite"]
  },
  Flapple: {
    teraType: "Grass",
    ability: "Hustle",
    items: ["Sitrus Berry"],
    nature: "Adamant",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Dragon Rush", "Grav Apple", "Aerial Ace", "Sucker Punch"]
  },
  Appletun: {
    ability: "Thick Fat",
    nature: "Sassy",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Apple Acid", "Dragon Pulse", "Dragon Tail", "Recover"],
    items: ["Leftovers"]
  },
  Silicobra: {
    ability: "Shed Skin",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Rock Blast", "Glare", "Rest", "Stealth Rock"],
    items: ["Eviolite", "Eject Button"]
  },
  Sandaconda: {
    ability: "Sand Spit",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 0,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 32
    },
    moves: ["Endeavor", "High Horsepower", "Glare", "Endure"],
    items: ["Focus Sash"]
  },
  Cramorant: {
    ability: "Gulp Missile",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 24,
      spa: 0,
      spd: 7,
      spe: 2
    },
    moves: ["Defog", "Roost", "Surf", "Brave Bird"],
    items: ["Heavy-Duty Boots"]
  },
  Arrokuda: {
    ability: "Swift Swim",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Close Combat", "Psychic Fangs", "Liquidation", "Flip Turn"],
    items: ["Life Orb", "Choice Band", "Choice Scarf"]
  },
  Barraskewda: {
    ability: "Swift Swim",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Liquidation", "Flip Turn", "Aqua Jet", "Close Combat"],
    items: ["Choice Band"]
  },
  Toxel: {
    ability: "Pickpocket",
    nature: "Relaxed",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Acid"],
    items: ["Eviolite"]
  },
  Toxtricity: {
    ability: "Punk Rock",
    nature: "Modest",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 1,
      spe: 31
    },
    moves: ["Overdrive", "Sludge Bomb", "Boomburst", "Volt Switch"],
    items: ["Leftovers"]
  },
  "Toxtricity-Low-Key": {
    ability: "Punk Rock",
    nature: "Modest",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 1,
      spe: 31
    },
    moves: ["Overdrive", "Sludge Bomb", "Boomburst", "Volt Switch"],
    items: ["Leftovers"]
  },
  Sizzlipede: {
    ability: "Flash Fire",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Brutal Swing", "Bug Bite", "Protect"],
    items: ["Eviolite"]
  },
  Centiskorch: {
    ability: "Flash Fire",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Brutal Swing", "Bug Bite", "Protect"],
    items: ["Leftovers"]
  },
  Clobbopus: {
    ability: "Limber",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Brick Break", "Close Combat", "Protect"],
    items: ["Eviolite"]
  },
  Grapploct: {
    ability: "Technician",
    nature: "Brave",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Liquidation", "Storm Throw", "Payback", "Mach Punch"],
    items: ["Black Belt", "Life Orb", "Choice Band"]
  },
  Sinistea: {
    ability: "Weak Armor",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Tera Blast", "Stored Power", "Nasty Plot", "Endure"],
    items: ["Weakness Policy", "Eviolite"]
  },
  "Sinistea-Antique": {
    ability: "Weak Armor",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Tera Blast", "Stored Power", "Nasty Plot", "Endure"],
    items: ["Weakness Policy", "Eviolite"]
  },
  Polteageist: {
    ability: "Weak Armor",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Shell Smash", "Shadow Ball", "Stored Power", "Protect"],
    items: ["Focus Sash"]
  },
  "Polteageist-Antique": {
    ability: "Weak Armor",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Shell Smash", "Shadow Ball", "Stored Power", "Protect"],
    items: ["Focus Sash"]
  },
  Hatenna: {
    ability: "Magic Bounce",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 4,
      atk: 0,
      def: 30,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Psychic", "Mystical Fire", "Healing Wish", "Trick Room"],
    items: ["Eviolite", "Choice Scarf"]
  },
  Hattrem: {
    ability: "Magic Bounce",
    nature: "Quiet",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Healing Wish", "Psychic", "Mystical Fire", "Nuzzle"],
    items: ["Eviolite"]
  },
  Hatterene: {
    ability: "Magic Bounce",
    nature: "Quiet",
    teraType: "Psychic",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Expanding Force", "Protect", "Trick Room"],
    items: ["Life Orb", "Focus Sash", "Sitrus Berry", "Fairy Feather", "Twisted Spoon", "Leftovers"]
  },
  Impidimp: {
    ability: "Prankster",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Reflect", "Light Screen", "Parting Shot"],
    items: ["Light Clay"]
  },
  Morgrem: {
    ability: "Prankster",
    nature: "Calm",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Reflect", "Light Screen", "Parting Shot", "Thunder Wave"],
    items: ["Eviolite"]
  },
  Grimmsnarl: {
    ability: "Prankster",
    nature: "Careful",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 0,
      def: 19,
      spa: 0,
      spd: 15,
      spe: 0
    },
    moves: ["Spirit Break", "Light Screen", "Parting Shot", "Reflect"],
    items: ["Light Clay"]
  },
  Obstagoon: {
    ability: "Reckless",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Assurance", "Body Press", "Body Slam", "Protect"],
    items: ["Leftovers"]
  },
  Perrserker: {
    ability: "Tough Claws",
    nature: "Adamant",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Stealth Rock", "Iron Head", "Knock Off", "U-turn"],
    items: ["Leftovers"]
  },
  Cursola: {
    ability: "Weak Armor",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ancient Power", "Blizzard", "Brine", "Protect"],
    items: ["Leftovers"]
  },
  "Sirfetch’d": {
    ability: "Steadfast",
    nature: "Jolly",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Body Slam", "Brave Bird", "Meteor Assault", "Protect"],
    items: ["Leftovers"]
  },
  "Mr. Rime": {
    ability: "Screen Cleaner",
    nature: "Modest",
    teraType: "Ice",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Frost Breath", "Calm Mind", "Protect"],
    items: ["Bright Powder", "Focus Sash", "Sitrus Berry", "Focus Band", "Never-Melt Ice", "Assault Vest", "Leftovers"]
  },
  Runerigus: {
    ability: "Wandering Spirit",
    nature: "Modest",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 2
    },
    moves: ["Shadow Ball", "Dark Pulse", "Earth Power", "Protect"],
    items: ["Sitrus Berry"]
  },
  Milcery: {
    ability: "Aroma Veil",
    nature: "Calm",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Draining Kiss", "Stored Power", "Recover"],
    items: ["Eviolite", "Heavy-Duty Boots"]
  },
  Alcremie: {
    ability: "Aroma Veil",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Dazzling Gleam", "Decorate", "Helping Hand", "Light Screen"],
    items: ["Rocky Helmet", "Sitrus Berry", "Babiri Berry", "Choice Scarf", "Iron Ball"]
  },
  Falinks: {
    ability: "Battle Armor",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Close Combat", "Knock Off", "No Retreat", "Iron Head"],
    items: ["Falinksite", "Life Orb"]
  },
  "Falinks-Mega": {
    ability: "Defiant",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Close Combat", "Coaching", "Iron Head", "Protect"],
    items: ["Falinksite"]
  },
  Pincurchin: {
    ability: "Electric Surge",
    nature: "Quiet",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 2,
      spe: 0
    },
    moves: ["Scald", "Rising Voltage", "Sucker Punch", "Protect"],
    items: ["Life Orb", "Eject Button", "Electric Seed", "Leftovers", "Sitrus Berry", "Magnet"]
  },
  Snom: {
    ability: "Ice Scales",
    nature: "Quiet",
    teraType: "Ice",
    sps: {
      hp: 1,
      atk: 0,
      def: 20,
      spa: 30,
      spd: 15,
      spe: 0
    },
    moves: ["Bug Bite"],
    items: ["Eviolite", "Focus Sash", "Occa Berry", "Loaded Dice"]
  },
  Frosmoth: {
    ability: "Ice Scales",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 15,
      atk: 0,
      def: 29,
      spa: 6,
      spd: 1,
      spe: 15
    },
    moves: ["Tera Blast", "Protect", "Quiver Dance", "Blizzard"],
    items: ["Grassy Seed"]
  },
  Stonjourner: {
    ability: "Power Spot",
    nature: "Impish",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Body Press", "Rock Slide", "Protect", "Wide Guard"],
    items: ["Figy Berry"]
  },
  Eiscue: {
    ability: "Ice Face",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Liquidation", "Ice Spinner", "Icicle Spear", "Belly Drum"],
    items: ["Loaded Dice", "Sitrus Berry", "Salac Berry", "Leftovers"]
  },
  "Eiscue-Noice": {
    ability: "Ice Face",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Liquidation", "Ice Spinner", "Icicle Spear", "Belly Drum"],
    items: ["Loaded Dice", "Sitrus Berry", "Salac Berry", "Leftovers"]
  },
  Indeedee: {
    ability: "Psychic Surge",
    nature: "Modest",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Expanding Force", "Mystical Fire", "Protect", "Trick"],
    items: ["Choice Scarf", "Focus Sash", "Rocky Helmet", "Psychic Seed", "Choice Specs", "Twisted Spoon", "Terrain Extender"]
  },
  "Indeedee-F": {
    ability: "Psychic Surge",
    nature: "Bold",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Psychic", "Follow Me", "Helping Hand", "Protect"],
    items: ["Rocky Helmet", "Sitrus Berry", "Psychic Seed", "Colbur Berry"]
  },
  Morpeko: {
    ability: "Hunger Switch",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Aura Wheel", "Knock Off", "Rapid Spin", "Parting Shot"],
    items: ["Leftovers"]
  },
  "Morpeko-Hangry": {
    ability: "Hunger Switch",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Aura Wheel", "Knock Off", "Rapid Spin", "Parting Shot"],
    items: ["Leftovers"]
  },
  Cufant: {
    ability: "Sheer Force",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Play Rough", "Iron Head", "Heavy Slam"],
    items: ["Eviolite", "Life Orb", "Choice Band", "Assault Vest", "Chesto Berry", "Leftovers", "Rocky Helmet", "Metal Coat"]
  },
  Copperajah: {
    ability: "Sheer Force",
    nature: "Careful",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 0,
      spd: 29,
      spe: 4
    },
    moves: ["Stealth Rock", "Iron Head", "Knock Off", "Whirlwind"],
    items: ["Leftovers"]
  },
  Dracozolt: {
    ability: "Volt Absorb",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Aerial Ace", "Body Slam", "Bolt Beak", "Protect"],
    items: ["Leftovers"]
  },
  Arctozolt: {
    ability: "Volt Absorb",
    nature: "Jolly",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Avalanche", "Body Slam", "Bolt Beak", "Protect"],
    items: ["Leftovers"]
  },
  Dracovish: {
    ability: "Water Absorb",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Body Slam", "Brutal Swing", "Protect"],
    items: ["Leftovers"]
  },
  Arctovish: {
    ability: "Water Absorb",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Avalanche", "Bite", "Body Slam", "Protect"],
    items: ["Leftovers"]
  },
  Duraludon: {
    ability: "Light Metal",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Flash Cannon", "Body Press", "Thunderbolt"],
    items: ["Expert Belt"]
  },
  Dreepy: {
    ability: "Cursed Body",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Draco Meteor", "Dragon Tail", "Astonish", "Protect"],
    items: ["Eviolite"]
  },
  Drakloak: {
    ability: "Infiltrator",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 19,
      spa: 0,
      spd: 19,
      spe: 26
    },
    moves: ["Will-O-Wisp", "Reflect", "Light Screen", "Curse"],
    items: ["Eviolite", "Choice Scarf", "Leftovers", "Heavy-Duty Boots"]
  },
  Dragapult: {
    ability: "Clear Body",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Hydro Pump", "Shadow Ball", "Will-O-Wisp"],
    items: ["Choice Specs", "Choice Band", "Life Orb", "Focus Sash"]
  },
  Zacian: {
    ability: "Intrepid Sword",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Play Rough", "Crunch", "Wild Charge", "Close Combat"],
    items: ["Choice Band"]
  },
  "Zacian-Crowned": {
    ability: "Intrepid Sword",
    nature: "Jolly",
    teraType: "Fairy",
    sps: {
      hp: 9,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 23
    },
    moves: ["Behemoth Blade", "Play Rough", "Protect", "Swords Dance"],
    items: ["Rusted Sword"]
  },
  Zamazenta: {
    ability: "Dauntless Shield",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 2,
      def: 11,
      spa: 0,
      spd: 0,
      spe: 21
    },
    moves: ["Iron Defense", "Body Press", "Crunch", "Roar"],
    items: ["Leftovers"]
  },
  "Zamazenta-Crowned": {
    ability: "Dauntless Shield",
    nature: "Impish",
    teraType: "Dragon",
    sps: {
      hp: 30,
      atk: 1,
      def: 20,
      spa: 0,
      spd: 13,
      spe: 2
    },
    moves: ["Body Press", "Wide Guard", "Protect", "Heavy Slam"],
    items: ["Rusted Shield"]
  },
  Eternatus: {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 14,
      atk: 0,
      def: 10,
      spa: 11,
      spd: 3,
      spe: 28
    },
    moves: ["Dynamax Cannon", "Sludge Bomb", "Shadow Ball", "Toxic Spikes"],
    items: ["Covert Cloak", "Power Herb", "Life Orb", "Leftovers"]
  },
  "Eternatus-Eternamax": {
    ability: "Pressure",
    nature: "Timid",
    teraType: "Poison",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Dragon Pulse", "Dynamax Cannon", "Protect"],
    items: ["Leftovers"]
  },
  Kubfu: {
    ability: "Inner Focus",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Close Combat", "Swords Dance", "Iron Head", "Protect"],
    items: ["Eviolite"]
  },
  Urshifu: {
    ability: "Unseen Fist",
    nature: "Adamant",
    teraType: "Stellar",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Wicked Blow", "Sucker Punch", "Detect"],
    items: ["Focus Sash", "Choice Band", "Covert Cloak", "Dread Plate", "Power Band"]
  },
  "Urshifu-Rapid-Strike": {
    ability: "Unseen Fist",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "U-turn", "Aqua Jet", "Surging Strikes"],
    items: ["Choice Band", "Choice Scarf", "Mystic Water", "Focus Sash"]
  },
  Zarude: {
    ability: "Leaf Guard",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Swords Dance", "Knock Off", "Power Whip", "Jungle Healing"],
    items: ["Leftovers"]
  },
  "Zarude-Dada": {
    ability: "Leaf Guard",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Acrobatics", "Aerial Ace", "Solar Blade", "Protect"],
    items: ["Leftovers"]
  },
  Regieleki: {
    ability: "Transistor",
    nature: "Timid",
    teraType: "Electric",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Thunderbolt", "Volt Switch", "Electroweb", "Protect"],
    items: ["Focus Sash", "Life Orb", "Magnet", "Choice Specs"]
  },
  Regidrago: {
    ability: "Dragon's Maw",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 0,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Dragon Energy", "Draco Meteor", "Earth Power", "Protect"],
    items: ["Life Orb", "Dragon Fang", "Choice Scarf", "Choice Specs"]
  },
  Glastrier: {
    ability: "Chilling Neigh",
    nature: "Impish",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Icicle Crash", "Body Press", "Protect", "Iron Defense"],
    items: ["Leftovers", "Clear Amulet"]
  },
  Spectrier: {
    ability: "Grim Neigh",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 31,
      atk: 0,
      def: 2,
      spa: 1,
      spd: 8,
      spe: 24
    },
    moves: ["Hex", "Snarl", "Protect", "Will-O-Wisp"],
    items: ["Sitrus Berry", "Covert Cloak", "Wide Lens", "Clear Amulet", "Life Orb"]
  },
  Calyrex: {
    ability: "Unnerve",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 11,
      spa: 0,
      spd: 0,
      spe: 22
    },
    moves: ["Calm Mind", "Agility", "Stored Power", "Giga Drain"],
    items: ["Weakness Policy"]
  },
  "Calyrex-Ice": {
    ability: "As One (Glastrier)",
    nature: "Adamant",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 7,
      def: 0,
      spa: 0,
      spd: 27,
      spe: 0
    },
    moves: ["Glacial Lance", "Trick Room", "Protect", "Leech Seed"],
    items: ["Leftovers", "Clear Amulet"]
  },
  "Calyrex-Shadow": {
    ability: "As One (Spectrier)",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Astral Barrage", "Psychic", "Protect", "Encore"],
    items: ["Focus Sash", "Life Orb", "Spooky Plate"]
  },
  Wyrdeer: {
    teraType: "Normal",
    ability: "Intimidate",
    items: ["Mental Herb"],
    nature: "Relaxed",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Psyshield Bash", "Trick Room", "Hypnosis", "Gravity"]
  },
  Kleavor: {
    ability: "Sharpness",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["X-Scissor", "Rock Slide", "Stone Axe", "Feint"],
    items: ["Focus Sash", "White Herb", "Choice Scarf", "Life Orb", "Wide Lens", "Choice Band"]
  },
  Ursaluna: {
    ability: "Guts",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 28,
      atk: 30,
      def: 5,
      spa: 0,
      spd: 2,
      spe: 1
    },
    moves: ["Headlong Rush", "Earthquake", "Facade", "Protect"],
    items: ["Flame Orb"]
  },
  "Ursaluna-Bloodmoon": {
    ability: "Mind's Eye",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Blood Moon", "Earth Power", "Hyper Voice", "Protect"],
    items: ["Life Orb", "Silk Scarf", "Assault Vest"]
  },
  Basculegion: {
    ability: "Adaptability",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 0,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Wave Crash", "Flip Turn", "Last Respects", "Aqua Jet"],
    items: ["Choice Scarf", "Choice Band", "Focus Sash", "Life Orb", "Mystic Water"]
  },
  "Basculegion-F": {
    ability: "Swift Swim",
    nature: "Modest",
    teraType: "Water",
    sps: {
      hp: 0,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Ice Beam", "Muddy Water", "Shadow Ball", "Protect"],
    items: ["Focus Sash", "Life Orb", "Choice Specs", "Choice Scarf", "Assault Vest"]
  },
  Sneasler: {
    ability: "Unburden",
    nature: "Adamant",
    teraType: "Fighting",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Dire Claw", "Fake Out", "Protect"],
    items: ["White Herb", "Grassy Seed", "Psychic Seed", "Focus Sash", "Electric Seed"]
  },
  Overqwil: {
    ability: "Intimidate",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Gunk Shot", "Throat Chop", "Protect", "Taunt"],
    items: ["Life Orb", "Leftovers", "Sitrus Berry", "Choice Band", "White Herb", "Focus Sash"]
  },
  Enamorus: {
    ability: "Contrary",
    nature: "Timid",
    teraType: "Stellar",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Moonblast", "Earth Power", "Tera Blast", "Healing Wish"],
    items: ["Choice Scarf"]
  },
  "Enamorus-Therian": {
    ability: "Overcoat",
    nature: "Modest",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Calm Mind", "Draining Kiss", "Earth Power", "Mystical Fire"],
    items: ["Heavy-Duty Boots"]
  },
  Sprigatito: {
    ability: "Protean",
    nature: "Serious",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Petal Blizzard", "Play Rough", "U-turn", "Shadow Claw"],
    items: ["Choice Scarf"]
  },
  Floragato: {
    ability: "Protean",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Petal Blizzard", "Play Rough", "U-turn", "Sucker Punch"],
    items: ["Eviolite", "Choice Scarf", "Choice Band"]
  },
  Meowscarada: {
    ability: "Protean",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Play Rough", "Flower Trick", "U-turn", "Knock Off"],
    items: ["Choice Band", "Choice Scarf", "Focus Sash", "Miracle Seed", "Choice Specs", "Life Orb", "Quick Claw"]
  },
  Fuecoco: {
    ability: "Unaware",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flamethrower", "Will-O-Wisp", "Slack Off", "Roar"],
    items: ["Eviolite"]
  },
  Crocalor: {
    ability: "Unaware",
    nature: "Sassy",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 0,
      def: 5,
      spa: 0,
      spd: 29,
      spe: 0
    },
    moves: ["Slack Off", "Flamethrower", "Will-O-Wisp", "Roar"],
    items: ["Eviolite"]
  },
  Skeledirge: {
    ability: "Unaware",
    nature: "Gentle",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 2,
      spe: 0
    },
    moves: ["Earth Power", "Torch Song", "Sunny Day", "Will-O-Wisp"],
    items: ["Leftovers", "Sitrus Berry", "Choice Specs", "Life Orb", "Assault Vest"]
  },
  Quaxly: {
    ability: "Moxie",
    nature: "Adamant",
    teraType: "Flying",
    sps: {
      hp: 1,
      atk: 30,
      def: 10,
      spa: 0,
      spd: 0,
      spe: 25
    },
    moves: ["Brave Bird", "Liquidation", "Rapid Spin", "Aqua Jet"],
    items: ["Eviolite"]
  },
  Quaxwell: {
    ability: "Torrent",
    nature: "Careful",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 2,
      def: 10,
      spa: 0,
      spd: 22,
      spe: 0
    },
    moves: ["Rapid Spin", "Roost", "Flip Turn", "Encore"],
    items: ["Eviolite"]
  },
  Quaquaval: {
    ability: "Moxie",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Protect", "Aqua Step", "Coaching"],
    items: ["Focus Sash"]
  },
  Lechonk: {
    ability: "Gluttony",
    nature: "Careful",
    teraType: "Flying",
    sps: {
      hp: 2,
      atk: 0,
      def: 32,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Body Slam", "Zen Headbutt", "Rest", "Protect"],
    items: ["Shell Bell", "Eviolite", "Liechi Berry"]
  },
  Oinkologne: {
    ability: "Lingering Aroma",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Double-Edge", "High Horsepower", "Body Press", "Facade"],
    items: ["Eject Button", "Assault Vest", "Aguav Berry", "Apicot Berry", "Ganlon Berry", "Salac Berry"]
  },
  "Oinkologne-F": {
    ability: "Aroma Veil",
    nature: "Impish",
    teraType: "Poison",
    sps: {
      hp: 1,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Play Rough", "Body Press", "Facade", "Curse"],
    items: ["Leftovers"]
  },
  Tarountula: {
    ability: "Insomnia",
    nature: "Impish",
    teraType: "Ghost",
    sps: {
      hp: 10,
      atk: 6,
      def: 20,
      spa: 0,
      spd: 25,
      spe: 5
    },
    moves: ["First Impression", "Circle Throw", "Toxic Spikes", "Spikes"],
    items: ["Focus Sash", "Eviolite", "Leftovers", "Heavy-Duty Boots"]
  },
  Spidops: {
    ability: "Prankster",
    nature: "Bold",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 14,
      spa: 0,
      spd: 19,
      spe: 0
    },
    moves: ["Sticky Web", "Spikes", "Taunt", "Memento"],
    items: ["Focus Sash"]
  },
  Nymble: {
    ability: "Tinted Lens",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["First Impression", "Leech Life", "U-turn", "Sucker Punch"],
    items: ["Life Orb"]
  },
  Lokix: {
    ability: "Tinted Lens",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["First Impression", "U-turn", "Knock Off", "Leech Life"],
    items: ["Choice Band"]
  },
  Pawmi: {
    ability: "Natural Cure",
    nature: "Bold",
    teraType: "Electric",
    sps: {
      hp: 11,
      atk: 0,
      def: 25,
      spa: 0,
      spd: 30,
      spe: 0
    },
    moves: ["Volt Switch", "Nuzzle", "Encore", "Wish"],
    items: ["Eviolite", "Focus Sash", "Choice Band"]
  },
  Pawmo: {
    ability: "Volt Absorb",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Wild Charge", "Low Kick", "Fake Out", "Protect"],
    items: ["Focus Sash"]
  },
  Pawmot: {
    ability: "Iron Fist",
    nature: "Jolly",
    teraType: "Stellar",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Double Shock", "Fake Out", "Revival Blessing"],
    items: ["Focus Sash", "Assault Vest"]
  },
  Tandemaus: {
    ability: "Own Tempo",
    nature: "Hardy",
    teraType: "Normal",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Double-Edge", "U-turn", "Thunder Wave", "Encore"],
    items: ["Eviolite", "Heat Rock", "Life Orb", "Ring Target", "Leftovers", "Choice Band", "Choice Scarf", "Loaded Dice"]
  },
  Maushold: {
    ability: "Friend Guard",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Bite", "Population Bomb", "Protect", "Super Fang"],
    items: ["Wide Lens", "Chople Berry", "Focus Sash", "Sitrus Berry", "Rocky Helmet", "King's Rock", "Leftovers", "Choice Band", "Silk Scarf"]
  },
  "Maushold-Four": {
    ability: "Friend Guard",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Feint", "Follow Me", "Protect", "Super Fang"],
    items: ["Focus Sash", "Wide Lens", "Chople Berry"]
  },
  Fidough: {
    ability: "Own Tempo",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Play Rough", "Protect", "Yawn", "Wish"],
    items: ["Eviolite"]
  },
  Dachsbun: {
    ability: "Well-Baked Body",
    nature: "Bold",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 25,
      spa: 0,
      spd: 8,
      spe: 0
    },
    moves: ["Body Press", "Snarl", "Protect", "Helping Hand"],
    items: ["Leftovers"]
  },
  Smoliv: {
    ability: "Early Bird",
    nature: "Modest",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earth Power", "Tera Blast", "Giga Drain", "Strength Sap"],
    items: ["Eviolite"]
  },
  Dolliv: {
    ability: "Harvest",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Giga Drain", "Strength Sap", "Substitute", "Protect"],
    items: ["Sitrus Berry"]
  },
  Arboliva: {
    ability: "Seed Sower",
    nature: "Modest",
    teraType: "Fire",
    sps: {
      hp: 30,
      atk: 0,
      def: 1,
      spa: 18,
      spd: 16,
      spe: 1
    },
    moves: ["Giga Drain", "Earth Power", "Dazzling Gleam", "Protect"],
    items: ["Leftovers"]
  },
  Squawkabilly: {
    ability: "Hustle",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Brave Bird", "Double-Edge", "U-turn", "Quick Attack"],
    items: ["Leftovers"]
  },
  "Squawkabilly-Blue": {
    ability: "Hustle",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Brave Bird", "Double-Edge", "U-turn", "Quick Attack"],
    items: ["Leftovers"]
  },
  "Squawkabilly-White": {
    ability: "Hustle",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Brave Bird", "Double-Edge", "U-turn", "Quick Attack"],
    items: ["Leftovers"]
  },
  "Squawkabilly-Yellow": {
    ability: "Hustle",
    nature: "Adamant",
    teraType: "Normal",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Brave Bird", "Double-Edge", "U-turn", "Quick Attack"],
    items: ["Leftovers"]
  },
  Nacli: {
    ability: "Purifying Salt",
    nature: "Impish",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Stone Edge", "Recover", "Stealth Rock"],
    items: ["Eviolite", "Damp Rock", "Leftovers", "Power Herb", "Aguav Berry", "Shell Bell", "Smooth Rock"]
  },
  Naclstack: {
    ability: "Purifying Salt",
    nature: "Careful",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Salt Cure", "Protect", "Recover", "Curse"],
    items: ["Eviolite"]
  },
  Garganacl: {
    ability: "Purifying Salt",
    nature: "Careful",
    teraType: "Rock",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Salt Cure", "Recover", "Protect", "Stealth Rock"],
    items: ["Leftovers"]
  },
  Charcadet: {
    ability: "Flash Fire",
    nature: "Hasty",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Flamethrower", "Flame Charge", "Will-O-Wisp", "Destiny Bond"],
    items: ["Eviolite", "Focus Sash", "Flame Plate", "Leftovers", "Charcoal", "Aguav Berry", "Safety Goggles", "Choice Scarf", "Expert Belt", "Choice Specs", "Heavy-Duty Boots", "White Herb", "Life Orb", "Eject Pack", "Rocky Helmet", "Choice Band"]
  },
  Armarouge: {
    ability: "Weak Armor",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Armor Cannon", "Expanding Force", "Stored Power", "Protect"],
    items: ["Weakness Policy", "Life Orb", "Focus Sash", "Choice Specs", "Psychic Seed"]
  },
  Ceruledge: {
    ability: "Flash Fire",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Poltergeist", "Bitter Blade", "Protect", "Swords Dance"],
    items: ["Focus Sash", "Life Orb", "Colbur Berry", "Grassy Seed", "Sitrus Berry", "Assault Vest", "Kasib Berry", "Electric Seed", "Weakness Policy"]
  },
  Tadbulb: {
    ability: "Own Tempo",
    nature: "Hardy",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Thunder", "Thunderbolt", "Discharge", "Volt Switch"],
    items: ["Quick Claw", "Eviolite", "Leftovers"]
  },
  Bellibolt: {
    ability: "Electromorphosis",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 2,
      spe: 0
    },
    moves: ["Muddy Water", "Thunderbolt", "Parabolic Charge", "Acid Spray"],
    items: ["Assault Vest", "Life Orb", "Light Clay", "Leftovers", "Magnet", "Air Balloon", "Electric Seed"]
  },
  Wattrel: {
    ability: "Volt Absorb",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Hurricane", "Thunderbolt", "Volt Switch", "Weather Ball"],
    items: ["Eviolite", "Choice Scarf", "Life Orb"]
  },
  Kilowattrel: {
    ability: "Competitive",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Thunderbolt", "Air Slash", "Tailwind", "Protect"],
    items: ["Focus Sash"]
  },
  Maschiff: {
    ability: "Stakeout",
    nature: "Jolly",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 27,
      def: 0,
      spa: 0,
      spd: 14,
      spe: 24
    },
    moves: ["Crunch", "Play Rough", "Fire Fang", "Psychic Fangs"],
    items: ["Choice Scarf"]
  },
  Mabosstiff: {
    ability: "Stakeout",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Crunch", "Play Rough", "Psychic Fangs", "Destiny Bond"],
    items: ["Choice Scarf"]
  },
  Shroodle: {
    ability: "Prankster",
    nature: "Relaxed",
    teraType: "Flying",
    sps: {
      hp: 16,
      atk: 0,
      def: 30,
      spa: 0,
      spd: 20,
      spe: 0
    },
    moves: ["U-turn", "Encore", "Parting Shot", "Sunny Day"],
    items: ["Heat Rock", "Damp Rock", "Grassy Seed"]
  },
  Grafaiai: {
    ability: "Prankster",
    nature: "Jolly",
    teraType: "Flying",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Encore", "Parting Shot", "Super Fang", "Toxic"],
    items: ["Focus Sash", "Psychic Seed", "Rocky Helmet", "Sitrus Berry", "Colbur Berry", "Shuca Berry", "Grassy Seed"]
  },
  Bramblin: {
    ability: "Wind Rider",
    nature: "Impish",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Rapid Spin", "Shadow Sneak", "Strength Sap", "Spikes"],
    items: ["Eviolite"]
  },
  Brambleghast: {
    ability: "Wind Rider",
    nature: "Jolly",
    teraType: "Fairy",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Poltergeist", "Power Whip", "Rapid Spin", "Strength Sap"],
    items: ["Heavy-Duty Boots"]
  },
  Toedscool: {
    ability: "Mycelium Might",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earth Power", "Giga Drain", "Knock Off", "Rapid Spin"],
    items: ["Eviolite"]
  },
  Toedscruel: {
    ability: "Mycelium Might",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 16,
      atk: 0,
      def: 23,
      spa: 1,
      spd: 2,
      spe: 24
    },
    moves: ["Earth Power", "Acid Spray", "Spore", "Rage Powder"],
    items: ["Covert Cloak"]
  },
  Klawf: {
    ability: "Regenerator",
    nature: "Impish",
    teraType: "Ground",
    sps: {
      hp: 32,
      atk: 2,
      def: 32,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["High Horsepower", "Rock Blast", "Stealth Rock", "Swords Dance"],
    items: ["Leftovers", "Heat Rock", "Rocky Helmet", "Life Orb", "Assault Vest", "Focus Sash"]
  },
  Capsakid: {
    ability: "Chlorophyll",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Solar Beam", "Tera Blast", "Giga Drain", "Sunny Day"],
    items: ["Heat Rock", "Lum Berry", "Choice Scarf", "Miracle Seed", "Eviolite", "Choice Specs", "Shell Bell", "Leftovers", "Focus Sash"]
  },
  Scovillain: {
    ability: "Moody",
    nature: "Bold",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 19,
      spa: 0,
      spd: 15,
      spe: 0
    },
    moves: ["Overheat", "Leech Seed", "Protect", "Rage Powder"],
    items: ["Scovillainite"]
  },
  "Scovillain-Mega": {
    ability: "Spicy Spray",
    nature: "Bold",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 19,
      spa: 0,
      spd: 15,
      spe: 0
    },
    moves: ["Overheat", "Leech Seed", "Protect", "Rage Powder"],
    items: ["Scovillainite"]
  },
  Rellor: {
    ability: "Shed Skin",
    nature: "Adamant",
    teraType: "Bug",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Gunk Shot", "Recover", "Cosmic Power"],
    items: ["Eviolite", "Focus Sash", "Leftovers", "Metronome"]
  },
  Rabsca: {
    ability: "Synchronize",
    nature: "Quiet",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Trick Room", "Bug Buzz", "Psychic", "Revival Blessing"],
    items: ["Heavy-Duty Boots"]
  },
  Flittle: {
    ability: "Speed Boost",
    nature: "Timid",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Tera Blast", "Stored Power", "Calm Mind", "Protect"],
    items: ["Focus Sash", "Weakness Policy", "Eviolite"]
  },
  Espathra: {
    ability: "Speed Boost",
    nature: "Timid",
    teraType: "Psychic",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Lumina Crash", "Baton Pass", "Calm Mind", "Protect"],
    items: ["Grassy Seed", "Electric Seed", "Sitrus Berry", "Mirror Herb", "Focus Sash", "Psychic Seed", "Choice Scarf"]
  },
  Tinkatink: {
    ability: "Pickpocket",
    nature: "Calm",
    teraType: "Fairy",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Knock Off", "Draining Kiss", "Stealth Rock", "Thunder Wave"],
    items: ["Eviolite", "Air Balloon", "Oran Berry"]
  },
  Tinkatuff: {
    ability: "Mold Breaker",
    nature: "Impish",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Knock Off", "Stealth Rock", "Thunder Wave", "Encore"],
    items: ["Eviolite"]
  },
  Tinkaton: {
    ability: "Mold Breaker",
    nature: "Adamant",
    teraType: "Fairy",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Gigaton Hammer", "Play Rough", "Knock Off", "Fake Out"],
    items: ["Assault Vest", "Focus Sash", "Metal Coat", "Occa Berry", "Life Orb", "Expert Belt", "Leftovers", "Eject Button"]
  },
  Wiglett: {
    ability: "Gooey",
    nature: "Jolly",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Liquidation", "Throat Chop", "Memento", "Protect"],
    items: ["Focus Sash", "Eviolite", "Smooth Rock", "Liechi Berry", "Toxic Orb", "Life Orb"]
  },
  Wugtrio: {
    ability: "Gooey",
    nature: "Jolly",
    teraType: "Flying",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Liquidation", "Tera Blast", "Sucker Punch", "Aqua Jet"],
    items: ["Choice Band", "Weakness Policy"]
  },
  Bombirdier: {
    ability: "Big Pecks",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 0,
      spd: 23,
      spe: 10
    },
    moves: ["Knock Off", "Stealth Rock", "U-turn", "Roost"],
    items: ["Heavy-Duty Boots"]
  },
  Finizen: {
    ability: "Water Veil",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 6,
      atk: 0,
      def: 0,
      spa: 30,
      spd: 0,
      spe: 30
    },
    moves: ["Boomburst", "Ice Beam", "Surf", "Protect"],
    items: ["Life Orb"]
  },
  Palafin: {
    ability: "Zero to Hero",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Drain Punch", "Flip Turn", "Jet Punch", "Protect"],
    items: ["Mystic Water", "Choice Scarf", "Choice Band", "Life Orb", "Assault Vest"]
  },
  "Palafin-Hero": {
    ability: "Zero to Hero",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Jet Punch", "Wave Crash", "Protect", "Haze"],
    items: ["Mystic Water"]
  },
  Varoom: {
    ability: "Overcoat",
    nature: "Brave",
    teraType: "Flying",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Gunk Shot", "Spin Out", "Parting Shot", "Protect"],
    items: ["Eviolite"]
  },
  Revavroom: {
    ability: "Filter",
    nature: "Adamant",
    teraType: "Ground",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Shift Gear", "Iron Head", "Gunk Shot", "High Horsepower"],
    items: ["Air Balloon"]
  },
  Cyclizar: {
    ability: "Regenerator",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 15,
      atk: 0,
      def: 0,
      spa: 0,
      spd: 19,
      spe: 32
    },
    moves: ["Shed Tail", "Draco Meteor", "Protect", "Endeavor"],
    items: ["Covert Cloak"]
  },
  Orthworm: {
    ability: "Earth Eater",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 31,
      atk: 0,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 3
    },
    moves: ["Heavy Slam", "Helping Hand", "Body Press", "Smack Down"],
    items: ["Occa Berry"]
  },
  Glimmet: {
    ability: "Toxic Debris",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Sludge Bomb", "Power Gem", "Mud Shot", "Stealth Rock"],
    items: ["Eviolite", "Focus Sash", "Power Herb"]
  },
  Glimmora: {
    ability: "Toxic Debris",
    nature: "Modest",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Earth Power", "Sludge Bomb", "Power Gem", "Spiky Shield"],
    items: ["Focus Sash", "Life Orb", "Assault Vest", "Shuca Berry"]
  },
  "Glimmora-Mega": {
    ability: "Adaptability",
    nature: "Modest",
    teraType: "Rock",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Earth Power", "Sludge Bomb", "Power Gem", "Spiky Shield"],
    items: ["Glimmoranite"]
  },
  Greavard: {
    ability: "Fluffy",
    nature: "Impish",
    teraType: "Bug",
    sps: {
      hp: 1,
      atk: 20,
      def: 25,
      spa: 0,
      spd: 20,
      spe: 0
    },
    moves: ["Stomping Tantrum", "Ice Fang", "Shadow Sneak", "Pain Split"],
    items: ["Eviolite", "Weakness Policy"]
  },
  Houndstone: {
    ability: "Sand Rush",
    nature: "Adamant",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Last Respects", "Ally Switch", "Protect", "Will-O-Wisp"],
    items: ["Life Orb", "Choice Band", "Spell Tag", "Focus Sash"]
  },
  Flamigo: {
    ability: "Scrappy",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Dual Wingbeat", "Detect", "Wide Guard"],
    items: ["Focus Sash", "Life Orb", "Choice Scarf", "Sitrus Berry", "White Herb", "Leftovers", "Choice Band"]
  },
  Cetoddle: {
    ability: "Thick Fat",
    nature: "Adamant",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Earthquake", "Icicle Crash", "Knock Off", "Ice Shard"],
    items: ["Eviolite", "Salac Berry"]
  },
  Cetitan: {
    ability: "Slush Rush",
    nature: "Jolly",
    teraType: "Ground",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Belly Drum", "Ice Spinner", "Earthquake", "Knock Off"],
    items: ["Sitrus Berry"]
  },
  Veluza: {
    ability: "Sharpness",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Fillet Away", "Aqua Cutter", "Psycho Cut", "Substitute"],
    items: ["Sitrus Berry"]
  },
  Dondozo: {
    ability: "Unaware",
    nature: "Adamant",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Wave Crash", "Earthquake", "Order Up", "Protect"],
    items: ["Leftovers", "Life Orb", "Assault Vest", "Sitrus Berry"]
  },
  Tatsugiri: {
    ability: "Commander",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Muddy Water", "Icy Wind", "Protect"],
    items: ["Focus Sash", "Choice Scarf", "Toxic Orb", "Haban Berry", "Assault Vest", "Sitrus Berry", "Wide Lens"]
  },
  "Tatsugiri-Droopy": {
    ability: "Commander",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 7,
      atk: 0,
      def: 5,
      spa: 28,
      spd: 1,
      spe: 25
    },
    moves: ["Draco Meteor", "Muddy Water", "Protect", "Helping Hand"],
    items: ["Tatsugirinite", "Safety Goggles", "Focus Sash", "Choice Scarf", "Assault Vest"]
  },
  "Tatsugiri-Droopy-Mega": {
    ability: "Special Order",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Hydro Pump", "Muddy Water", "Protect"],
    items: ["Tatsugirinite"]
  },
  "Tatsugiri-Stretchy": {
    ability: "Commander",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 7,
      atk: 0,
      def: 5,
      spa: 28,
      spd: 1,
      spe: 25
    },
    moves: ["Draco Meteor", "Muddy Water", "Protect", "Helping Hand"],
    items: ["Tatsugirinite", "Safety Goggles", "Focus Sash", "Choice Scarf", "Assault Vest"]
  },
  "Tatsugiri-Stretchy-Mega": {
    ability: "Special Order",
    nature: "Modest",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Hydro Pump", "Muddy Water", "Protect"],
    items: ["Tatsugirinite"]
  },
  Annihilape: {
    ability: "Defiant",
    nature: "Careful",
    teraType: "Fighting",
    sps: {
      hp: 29,
      atk: 1,
      def: 0,
      spa: 0,
      spd: 30,
      spe: 6
    },
    moves: ["Drain Punch", "Rage Fist", "Bulk Up", "Protect"],
    items: ["Sitrus Berry", "Leftovers", "Choice Scarf", "Assault Vest", "Life Orb", "Focus Sash", "Spell Tag", "Coba Berry"]
  },
  Clodsire: {
    ability: "Unaware",
    nature: "Careful",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 1,
      def: 1,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Earthquake", "Recover", "Toxic", "Amnesia"],
    items: ["Heavy-Duty Boots"]
  },
  Farigiraf: {
    ability: "Armor Tail",
    nature: "Calm",
    teraType: "Normal",
    sps: {
      hp: 29,
      atk: 0,
      def: 17,
      spa: 0,
      spd: 20,
      spe: 0
    },
    moves: ["Psychic", "Helping Hand", "Protect", "Trick Room"],
    items: ["Sitrus Berry", "Colbur Berry", "Grassy Seed"]
  },
  Dudunsparce: {
    ability: "Serene Grace",
    nature: "Careful",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 2,
      def: 0,
      spa: 0,
      spd: 32,
      spe: 0
    },
    moves: ["Body Slam", "Dragon Tail", "Coil", "Roost"],
    items: ["Leftovers"]
  },
  Kingambit: {
    ability: "Defiant",
    nature: "Adamant",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 32,
      def: 2,
      spa: 0,
      spd: 0,
      spe: 0
    },
    moves: ["Kowtow Cleave", "Sucker Punch", "Protect", "Swords Dance"],
    items: ["Life Orb", "Assault Vest", "Chople Berry", "Black Glasses", "Focus Sash"]
  },
  "Great Tusk": {
    ability: "Protosynthesis",
    nature: "Jolly",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Headlong Rush", "Ice Spinner", "Rapid Spin", "Knock Off"],
    items: ["Rocky Helmet"]
  },
  "Scream Tail": {
    ability: "Protosynthesis",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 0,
      def: 23,
      spa: 1,
      spd: 1,
      spe: 9
    },
    moves: ["Dazzling Gleam", "Disable", "Encore", "Protect"],
    items: ["Booster Energy"]
  },
  "Brute Bonnet": {
    ability: "Protosynthesis",
    nature: "Impish",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 31,
      spa: 0,
      spd: 2,
      spe: 0
    },
    moves: ["Seed Bomb", "Sucker Punch", "Spore", "Rage Powder"],
    items: ["Sitrus Berry", "Covert Cloak"]
  },
  "Flutter Mane": {
    ability: "Protosynthesis",
    nature: "Timid",
    teraType: "Normal",
    sps: {
      hp: 3,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 31
    },
    moves: ["Moonblast", "Shadow Ball", "Icy Wind", "Protect"],
    items: ["Focus Sash", "Booster Energy"]
  },
  "Slither Wing": {
    ability: "Protosynthesis",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["First Impression", "Close Combat", "U-turn", "Earthquake"],
    items: ["Assault Vest"]
  },
  "Sandy Shocks": {
    ability: "Protosynthesis",
    nature: "Timid",
    teraType: "Stellar",
    sps: {
      hp: 6,
      atk: 0,
      def: 1,
      spa: 26,
      spd: 1,
      spe: 32
    },
    moves: ["Protect", "Earth Power", "Thunderbolt", "Electroweb"],
    items: ["Booster Energy"]
  },
  "Iron Treads": {
    ability: "Quark Drive",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 31
    },
    moves: ["Steel Roller", "High Horsepower", "Iron Head", "Protect"],
    items: ["Life Orb", "Choice Band"]
  },
  "Iron Bundle": {
    ability: "Quark Drive",
    nature: "Timid",
    teraType: "Ghost",
    sps: {
      hp: 3,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 31
    },
    moves: ["Freeze-Dry", "Icy Wind", "Protect", "Encore"],
    items: ["Focus Sash", "Safety Goggles"]
  },
  "Iron Hands": {
    ability: "Quark Drive",
    nature: "Brave",
    teraType: "Bug",
    sps: {
      hp: 11,
      atk: 23,
      def: 2,
      spa: 0,
      spd: 30,
      spe: 0
    },
    moves: ["Wild Charge", "Drain Punch", "Fake Out", "Low Kick"],
    items: ["Assault Vest"]
  },
  "Iron Jugulis": {
    ability: "Quark Drive",
    nature: "Timid",
    teraType: "Steel",
    sps: {
      hp: 30,
      atk: 0,
      def: 9,
      spa: 6,
      spd: 9,
      spe: 12
    },
    moves: ["Hurricane", "Snarl", "Tailwind", "Protect"],
    items: ["Booster Energy"]
  },
  "Iron Moth": {
    ability: "Quark Drive",
    nature: "Timid",
    teraType: "Dark",
    sps: {
      hp: 22,
      atk: 0,
      def: 5,
      spa: 6,
      spd: 1,
      spe: 32
    },
    moves: ["Flamethrower", "Pounce", "Protect", "Toxic Spikes"],
    items: ["Booster Energy", "Expert Belt"]
  },
  "Iron Thorns": {
    ability: "Quark Drive",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Dragon Dance", "Supercell Slam", "Ice Punch", "Protect"],
    items: ["Booster Energy"]
  },
  Frigibax: {
    ability: "Thermal Exchange",
    nature: "Adamant",
    teraType: "Dragon",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Aqua Tail", "Icicle Crash", "Dragon Claw", "Crunch"],
    items: ["Eviolite", "Leftovers", "Life Orb", "Choice Scarf", "Shell Bell", "Choice Band", "Assault Vest", "Blunder Policy", "Expert Belt", "Icy Rock", "Draco Plate"]
  },
  Arctibax: {
    ability: "Thermal Exchange",
    nature: "Adamant",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Avalanche", "Dragon Claw", "Brick Break", "Crunch"],
    items: ["Eviolite"]
  },
  Baxcalibur: {
    ability: "Thermal Exchange",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Glaive Rush", "High Horsepower", "Ice Shard", "Protect"],
    items: ["Life Orb", "Assault Vest", "Choice Band", "Leftovers", "Never-Melt Ice"]
  },
  "Baxcalibur-Mega": {
    ability: "Thermal Exchange",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Glaive Rush", "High Horsepower", "Ice Shard", "Protect"],
    items: ["Baxcalibrite"]
  },
  Gimmighoul: {
    ability: "Rattled",
    nature: "Quiet",
    teraType: "Fighting",
    sps: {
      hp: 32,
      atk: 1,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 0
    },
    moves: ["Astonish"],
    items: ["Life Orb"]
  },
  "Gimmighoul-Roaming": {
    ability: "Run Away",
    nature: "Timid",
    teraType: "Ground",
    sps: {
      hp: 1,
      atk: 0,
      def: 10,
      spa: 30,
      spd: 0,
      spe: 25
    },
    moves: ["Astonish"],
    items: ["Life Orb", "Oran Berry"]
  },
  Gholdengo: {
    ability: "Good as Gold",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Make It Rain", "Shadow Ball", "Nasty Plot", "Protect"],
    items: ["Life Orb", "Choice Specs", "Metal Coat", "Choice Scarf"]
  },
  "Wo-Chien": {
    ability: "Tablets of Ruin",
    nature: "Bold",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 0,
      def: 6,
      spa: 1,
      spd: 3,
      spe: 24
    },
    moves: ["Protect", "Leech Seed", "Pollen Puff", "Ruination"],
    items: ["Leftovers"]
  },
  "Chien-Pao": {
    ability: "Sword of Ruin",
    nature: "Jolly",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 31
    },
    moves: ["Ice Spinner", "Sucker Punch", "Protect", "Ruination"],
    items: ["Focus Sash", "Assault Vest", "Life Orb"]
  },
  "Ting-Lu": {
    ability: "Vessel of Ruin",
    nature: "Impish",
    teraType: "Fairy",
    sps: {
      hp: 27,
      atk: 0,
      def: 17,
      spa: 0,
      spd: 22,
      spe: 0
    },
    moves: ["Throat Chop", "Sand Tomb", "Ruination", "Protect"],
    items: ["Leftovers", "Assault Vest", "Choice Band", "Rocky Helmet", "Safety Goggles", "Sitrus Berry"]
  },
  "Chi-Yu": {
    ability: "Beads of Ruin",
    nature: "Modest",
    teraType: "Ghost",
    sps: {
      hp: 7,
      atk: 0,
      def: 1,
      spa: 25,
      spd: 1,
      spe: 32
    },
    moves: ["Overheat", "Heat Wave", "Dark Pulse", "Snarl"],
    items: ["Choice Scarf"]
  },
  "Roaring Moon": {
    ability: "Protosynthesis",
    nature: "Jolly",
    teraType: "Poison",
    sps: {
      hp: 9,
      atk: 20,
      def: 1,
      spa: 0,
      spd: 4,
      spe: 32
    },
    moves: ["Knock Off", "Acrobatics", "Tailwind", "Protect"],
    items: ["Booster Energy"]
  },
  "Iron Valiant": {
    ability: "Quark Drive",
    nature: "Naive",
    teraType: "Ghost",
    sps: {
      hp: 2,
      atk: 32,
      def: 0,
      spa: 1,
      spd: 0,
      spe: 31
    },
    moves: ["Spirit Break", "Icy Wind", "Wide Guard", "Coaching"],
    items: ["Focus Sash", "Booster Energy"]
  },
  Koraidon: {
    ability: "Orichalcum Pulse",
    nature: "Jolly",
    teraType: "Fire",
    sps: {
      hp: 3,
      atk: 32,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 31
    },
    moves: ["Flare Blitz", "Flame Charge", "Protect", "Low Kick"],
    items: ["Clear Amulet", "Life Orb", "Ability Shield"]
  },
  Miraidon: {
    ability: "Hadron Engine",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 4,
      atk: 0,
      def: 4,
      spa: 25,
      spd: 1,
      spe: 32
    },
    moves: ["Draco Meteor", "Electro Drift", "Volt Switch", "Snarl"],
    items: ["Choice Scarf", "Life Orb", "Choice Specs"]
  },
  "Walking Wake": {
    ability: "Protosynthesis",
    nature: "Timid",
    teraType: "Water",
    sps: {
      hp: 1,
      atk: 0,
      def: 1,
      spa: 31,
      spd: 1,
      spe: 32
    },
    moves: ["Draco Meteor", "Hydro Steam", "Snarl", "Protect"],
    items: ["Assault Vest", "Life Orb", "Focus Sash", "Choice Specs", "Covert Cloak"]
  },
  "Iron Leaves": {
    ability: "Quark Drive",
    nature: "Jolly",
    teraType: "Normal",
    sps: {
      hp: 12,
      atk: 20,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 32
    },
    moves: ["Megahorn", "Leaf Blade", "Psyblade", "Protect"],
    items: ["Life Orb", "Choice Band"]
  },
  Dipplin: {
    ability: "Sticky Hold",
    nature: "Relaxed",
    teraType: "Poison",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 1,
      spd: 0,
      spe: 0
    },
    moves: ["Growth", "Recover", "Dragon Tail", "Giga Drain"],
    items: ["Eviolite"]
  },
  Poltchageist: {
    ability: "Heatproof",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 1,
      def: 32,
      spa: 0,
      spd: 1,
      spe: 0
    },
    moves: ["Leaf Storm", "Scald", "Shadow Ball", "Giga Drain"],
    items: ["Choice Scarf", "Eviolite"]
  },
  "Poltchageist-Artisan": {
    ability: "Hospitality",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Absorb", "Energy Ball", "Giga Drain", "Protect"],
    items: ["Eviolite"]
  },
  Sinistcha: {
    ability: "Hospitality",
    nature: "Bold",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 14,
      spa: 0,
      spd: 20,
      spe: 0
    },
    moves: ["Matcha Gotcha", "Protect", "Rage Powder", "Strength Sap"],
    items: ["Rocky Helmet", "Sitrus Berry", "Kasib Berry", "Colbur Berry", "Occa Berry", "Leftovers", "Coba Berry", "Wide Lens"]
  },
  "Sinistcha-Masterpiece": {
    ability: "Hospitality",
    nature: "Bold",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 14,
      spa: 0,
      spd: 20,
      spe: 0
    },
    moves: ["Matcha Gotcha", "Rage Powder", "Protect", "Trick Room"],
    items: ["Kasib Berry", "Sitrus Berry", "Occa Berry", "Coba Berry", "Colbur Berry", "Focus Sash"]
  },
  Okidogi: {
    ability: "Guard Dog",
    nature: "Adamant",
    teraType: "Water",
    sps: {
      hp: 29,
      atk: 15,
      def: 1,
      spa: 0,
      spd: 3,
      spe: 18
    },
    moves: ["Gunk Shot", "Drain Punch", "Upper Hand", "Knock Off"],
    items: ["Assault Vest", "Leftovers"]
  },
  Munkidori: {
    ability: "Toxic Chain",
    nature: "Timid",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Sludge Wave", "Psyshock", "Grass Knot", "U-turn"],
    items: ["Heavy-Duty Boots"]
  },
  Fezandipiti: {
    ability: "Toxic Chain",
    nature: "Careful",
    teraType: "Dark",
    sps: {
      hp: 32,
      atk: 20,
      def: 0,
      spa: 0,
      spd: 6,
      spe: 8
    },
    moves: ["Play Rough", "U-turn", "Roost", "Beat Up"],
    items: ["Heavy-Duty Boots"]
  },
  Ogerpon: {
    ability: "Defiant",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 6,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 3,
      spe: 24
    },
    moves: ["Wood Hammer", "Knock Off", "Follow Me", "Taunt"],
    items: ["Focus Sash", "Loaded Dice", "Covert Cloak"]
  },
  "Ogerpon-Cornerstone": {
    ability: "Sturdy",
    nature: "Jolly",
    teraType: "Rock",
    sps: {
      hp: 15,
      atk: 0,
      def: 24,
      spa: 0,
      spd: 0,
      spe: 27
    },
    moves: ["Ivy Cudgel", "Knock Off", "Spiky Shield", "Follow Me"],
    items: ["Cornerstone Mask"]
  },
  "Ogerpon-Hearthflame": {
    ability: "Mold Breaker",
    nature: "Adamant",
    teraType: "Fire",
    sps: {
      hp: 32,
      atk: 11,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 21
    },
    moves: ["Ivy Cudgel", "Grassy Glide", "Spiky Shield", "Follow Me"],
    items: ["Hearthflame Mask"]
  },
  "Ogerpon-Wellspring": {
    ability: "Water Absorb",
    nature: "Impish",
    teraType: "Water",
    sps: {
      hp: 32,
      atk: 1,
      def: 26,
      spa: 0,
      spd: 7,
      spe: 0
    },
    moves: ["Ivy Cudgel", "Spiky Shield", "Follow Me", "Taunt"],
    items: ["Wellspring Mask"]
  },
  Archaludon: {
    ability: "Stamina",
    nature: "Modest",
    teraType: "Steel",
    sps: {
      hp: 32,
      atk: 0,
      def: 0,
      spa: 2,
      spd: 32,
      spe: 0
    },
    moves: ["Electro Shot", "Dragon Pulse", "Flash Cannon", "Snarl"],
    items: ["Assault Vest", "Leftovers"]
  },
  Hydrapple: {
    ability: "Regenerator",
    nature: "Modest",
    teraType: "Grass",
    sps: {
      hp: 32,
      atk: 0,
      def: 2,
      spa: 32,
      spd: 0,
      spe: 0
    },
    moves: ["Fickle Beam", "Protect", "Syrup Bomb", "Earth Power"],
    items: ["Coba Berry"]
  },
  "Gouging Fire": {
    ability: "Protosynthesis",
    nature: "Jolly",
    teraType: "Dark",
    sps: {
      hp: 17,
      atk: 18,
      def: 1,
      spa: 0,
      spd: 1,
      spe: 29
    },
    moves: ["Flare Blitz", "Breaking Swipe", "Burning Bulwark", "Howl"],
    items: ["Booster Energy"]
  },
  "Raging Bolt": {
    ability: "Protosynthesis",
    nature: "Modest",
    teraType: "Electric",
    sps: {
      hp: 13,
      atk: 0,
      def: 9,
      spa: 25,
      spd: 1,
      spe: 18
    },
    moves: ["Thunderbolt", "Dragon Pulse", "Thunderclap", "Protect"],
    items: ["Booster Energy", "Assault Vest", "Life Orb"]
  },
  "Iron Boulder": {
    ability: "Quark Drive",
    nature: "Jolly",
    teraType: "Grass",
    sps: {
      hp: 1,
      atk: 32,
      def: 1,
      spa: 0,
      spd: 0,
      spe: 32
    },
    moves: ["Close Combat", "Mighty Cleave", "Zen Headbutt", "Protect"],
    items: ["Clear Amulet", "Choice Band"]
  },
  "Iron Crown": {
    ability: "Quark Drive",
    nature: "Timid",
    teraType: "Fire",
    sps: {
      hp: 1,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 1,
      spe: 32
    },
    moves: ["Psyshock", "Tera Blast", "Volt Switch", "Tachyon Cutter"],
    items: ["Assault Vest"]
  },
  Terapagos: {
    ability: "Tera Shift",
    nature: "Bold",
    teraType: "Stellar",
    sps: {
      hp: 22,
      atk: 0,
      def: 20,
      spa: 12,
      spd: 1,
      spe: 11
    },
    moves: ["Tera Starstorm", "Earth Power", "Protect", "Calm Mind"],
    items: ["Leftovers", "Electric Seed", "Choice Specs"]
  },
  "Terapagos-Stellar": {
    ability: "Teraform Zero",
    nature: "Modest",
    teraType: "Stellar",
    sps: {
      hp: 32,
      atk: 1,
      def: 23,
      spa: 10,
      spd: 0,
      spe: 0
    },
    moves: ["Tera Starstorm", "Earth Power", "Calm Mind", "Protect"],
    items: ["Leftovers"]
  },
  "Terapagos-Terastal": {
    ability: "Tera Shell",
    nature: "Modest",
    teraType: "Stellar",
    sps: {
      hp: 32,
      atk: 1,
      def: 23,
      spa: 10,
      spd: 0,
      spe: 0
    },
    moves: ["Tera Starstorm", "Earth Power", "Calm Mind", "Protect"],
    items: ["Leftovers"]
  },
  Pecharunt: {
    ability: "Poison Puppeteer",
    nature: "Calm",
    teraType: "Water",
    sps: {
      hp: 29,
      atk: 0,
      def: 1,
      spa: 10,
      spd: 20,
      spe: 6
    },
    moves: ["Malignant Chain", "Shadow Ball", "Protect", "Poison Gas"],
    items: ["Leftovers", "Rocky Helmet", "Black Sludge", "Sitrus Berry", "Wide Lens"]
  },
  "Tatsugiri-Mega": {
    ability: "Special Order",
    nature: "Timid",
    teraType: "Dragon",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Draco Meteor", "Muddy Water", "Icy Wind", "Protect"],
    items: ["Tatsugirinite"]
  },
  "Vivillon-Archipelago": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Continental": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Elegant": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Garden": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-High-Plains": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Icy-Snow": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Jungle": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Marine": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Modern": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Monsoon": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Ocean": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Polar": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-River": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Sandstorm": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Savanna": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Sun": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  },
  "Vivillon-Tundra": {
    ability: "Compound Eyes",
    nature: "Timid",
    teraType: "Bug",
    sps: {
      hp: 2,
      atk: 0,
      def: 0,
      spa: 32,
      spd: 0,
      spe: 32
    },
    moves: ["Hurricane", "Sleep Powder", "Rage Powder", "Protect"],
    items: ["Focus Sash", "Choice Scarf"]
  }
} as const satisfies Record<string, Moveset>

let movesets: Record<string, Moveset> = MOVESETS
let movesetsById = byId(movesets)

export function currentMovesets(): Record<string, Moveset> {
  return movesets
}

export function getMoveset(name: string): Moveset | undefined {
  return movesetsById[toID(name)]
}

export function publishMovesets(published: Record<string, Moveset>) {
  movesets = { ...MOVESETS, ...published }
  movesetsById = byId(movesets)
}

function byId(sets: Record<string, Moveset>): Record<string, Moveset> {
  return Object.fromEntries(Object.entries(sets).map(([name, moveset]) => [toID(name), moveset]))
}
