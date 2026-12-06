import { createLatinDescription } from "@calc/engine/description-text-latin"

const BRAZILIAN_PORTUGUESE = createLatinDescription("pt-BR", {
  stats: { HP: "HP", Atk: "Atk", Def: "Def", SpA: "SpA", SpD: "SpD", Spe: "Spe" },
  weather: {
    Sun: "Sun",
    Rain: "Rain",
    Sand: "Sand",
    Snow: "Snow",
    "Harsh Sunshine": "Harsh Sunshine",
    "Heavy Rain": "Heavy Rain",
    "Strong Winds": "Strong Winds"
  },
  endOfTurn: {
    "sandstorm damage": "dano de Sandstorm",
    "poison damage": "dano de Poison",
    "toxic damage": "dano de Badly Poison",
    "burn damage": "dano de Burn",
    "reduced burn damage": "dano de Burn reduzido",
    "trapping damage": "dano de aprisionamento",
    "Sea of Fire damage": "dano de Sea of Fire"
  },
  toxicTurn: turn => `dano de Badly Poison (turno ${turn})`,
  spikes: (layers, spikes) => `${layers} ${layers === "1" ? "camada" : "camadas"} de ${spikes}`,
  recovery: name => `recuperação de ${name}`,
  damage: name => `dano de ${name}`,
  and: " e ",
  recovered: " recuperados",
  lost: " perdidos",
  recoil: " de dano de recuo",
  crash: " de dano de falha",
  struggle: name => ` de dano de ${name}`,
  burned: "com Burn",
  rivalry: (buffed, name) => `${buffed ? "fortalecido" : "enfraquecido"} por ${name}`,
  firstUse: "(Primeiro Uso)",
  alliesFainted: count => `com ${count} ${count === 1 ? "aliado derrotado" : "aliados derrotados"}`,
  with: name => `com ${name}`,
  allyWith: name => `com ${name} do aliado`,
  boostedBy: name => `fortalecido por ${name}`,
  switching: "fortalecido pela troca",
  tera: type => `Tera ${type}`,
  power: "Poder",
  hits: count => `${count} golpes`,
  singleTarget: "alvo único",
  fireBoost: "Fire Boost",
  overTurns: turns => `em ${turns} turnos`,
  statChanges: " (com mudanças de stats)",
  protected: "protegido",
  inWeather: weather => `com ${weather}`,
  onTerrain: terrain => `em ${terrain}`,
  through: screens => `através de ${screens}`,
  critical: "com acerto crítico",
  inRoom: name => `em ${name}`,
  reducedBy: item => ` reduzido por ${item}`,
  considering: name => ` (com ${name})`,
  attackersAnd: "E",
  worstMoveEver: "talvez o pior golpe da história",
  ko: {
    koTurn: (n, multipleTurns) => (n === 1 ? "OHKO" : multipleTurns ? `KO em ${n} turnos` : `${n}HKO`),
    koUses: n => `KO em ${n} usos`,
    protects: (protects, turns, protect) => ` com ${protect} ${protects} ${protects === 1 ? "vez" : "vezes"} (${turns} turnos)`,
    qualifier: qualifier => (qualifier ? "aprox. " : ""),
    afterSeparator: " após ",
    possible: ko => `${ko} possível`,
    guaranteed: ko => `${ko} garantido`,
    chance: (percentage, ko) => `${percentage}% de chance de ${ko}`,
    notAKo: "sem KO",
    tenOrMore: "10HKO ou mais"
  }
})

export const BRAZILIAN_PORTUGUESE_HELPERS = BRAZILIAN_PORTUGUESE.helpers
export const DESCRIPTION_PT_BR = BRAZILIAN_PORTUGUESE.description
