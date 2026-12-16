import { registerNames } from "@data/i18n/localized-names"
import { NAMES as NAMES_PT_BR } from "@data/i18n/pt-BR"
import { RawDesc } from "@data/types"
import { BRAZILIAN_PORTUGUESE_HELPERS, DESCRIPTION_PT_BR } from "@calc/engine/description-text-pt"

const base: RawDesc = { attackerName: "Dragonite", defenderName: "Incineroar", moveName: "Extreme Speed" }

describe("Brazilian Portuguese damage description", () => {
  beforeAll(() => registerNames("pt-BR", NAMES_PT_BR))

  it("should write the attacker, the defender bulk and the defender in Brazilian Portuguese", () => {
    const description = BRAZILIAN_PORTUGUESE_HELPERS.buildDescription({ ...base, attackEVs: "252+ Atk", attackerItem: "Choice Band", hpEVs: "252 HP", defenseEVs: "4 SpD", defenderItem: "Sitrus Berry" })

    expect(description).toBe("252+ Atk Choice Band Dragonite Extreme Speed vs. 252 HP / 4 SpD Sitrus Berry Incineroar")
  })

  it("should show the Metronome boost of the uses after the item", () => {
    const description = BRAZILIAN_PORTUGUESE_HELPERS.buildDescription({ ...base, attackerItem: "Metronome", metronomeUses: { first: 1, last: 3 } })

    expect(description).toBe("Metronome (1.2x-1.6x) Dragonite Extreme Speed vs. Incineroar")
  })

  it("should place the states after the Pokémon and the boosts before the move", () => {
    const description = BRAZILIAN_PORTUGUESE_HELPERS.buildAttackerDescription({
      ...base,
      attackerTera: "Normal",
      isBurned: true,
      rivalry: "buffed",
      isStellarFirstUse: true,
      alliesFainted: 1,
      isHelpingHand: true,
      isFlowerGiftAttacker: true,
      isBattery: true,
      isSwitching: "out",
      moveBP: 80,
      moveType: "Normal",
      hits: 2,
      isSingleTarget: true,
      fireBoost: true,
      moveTurns: "over 3 turns (stat changes considered)"
    })

    expect(description).toBe(
      "Fire Boost Tera Normal Dragonite com Burn fortalecido por Rivalry (Primeiro Uso) com 1 aliado derrotado com Helping Hand com Flower Gift do aliado fortalecido por Battery fortalecido pela troca Extreme Speed (80 Poder Normal) (2 golpes) (alvo único) em 3 turnos (com mudanças de stats) "
    )
  })

  it("should write a weakened rivalry and several fainted allies", () => {
    const description = BRAZILIAN_PORTUGUESE_HELPERS.buildAttackerDescription({ ...base, rivalry: "nerfed", alliesFainted: 3 })

    expect(description).toBe("Dragonite enfraquecido por Rivalry com 3 aliados derrotados Extreme Speed ")
  })

  it("should place the field and the screens after the defender", () => {
    const description = BRAZILIAN_PORTUGUESE_HELPERS.buildDefenderTail({ ...base, isProtected: true, weather: "Rain", terrain: "Electric", isReflect: true, isLightScreen: true, isCritical: true, isWonderRoom: true })

    expect(description).toBe("Incineroar protegido com Rain e em Electric Terrain através de Reflect e Light Screen com acerto crítico em Wonder Room")
  })

  it("should translate the end of turn effects and the residual damage", () => {
    const texts = [
      ...["sandstorm damage", "toxic damage (turn 3)", "1 layer of Spikes", "2 layers of Spikes", "Leftovers recovery", "Black Sludge damage"].map(BRAZILIAN_PORTUGUESE_HELPERS.translateEndOfTurnText),
      ...["5 - 10% recovered", "5 - 10% lost", "9.5 - 11.2% recoil damage", "50% crash damage", "25% struggle damage"].map(BRAZILIAN_PORTUGUESE_HELPERS.translateResidualText)
    ]

    expect(texts).toEqual([
      "dano de Sandstorm",
      "dano de Badly Poison (turno 3)",
      "1 camada de Spikes",
      "2 camadas de Spikes",
      "recuperação de Leftovers",
      "dano de Black Sludge",
      "5 - 10% recuperados",
      "5 - 10% perdidos",
      "9.5 - 11.2% de dano de recuo",
      "50% de dano de falha",
      "25% de dano de Struggle"
    ])
  })

  it("should write the uses and the alternating Protects in Brazilian Portuguese", () => {
    const ko = DESCRIPTION_PT_BR.ko

    const texts = [ko.koUses(3), ko.protects(2), ko.protects(3)]

    expect(texts).toEqual(["KO em 3 usos", " com Protect 1 vez (3 turnos)", " com Protect 2 vezes (5 turnos)"])
  })

  it("should write the KO phrases and the other texts in Brazilian Portuguese", () => {
    const ko = DESCRIPTION_PT_BR.ko
    const texts = [
      ko.koTurn(1, false),
      ko.koTurn(2, false),
      ko.koTurn(3, true),
      ko.qualifier("approx. "),
      ko.qualifier(""),
      ko.possible("8HKO"),
      ko.guaranteed("2HKO"),
      ko.chance(75, "2HKO"),
      ko.notAKo,
      ko.tenOrMore,
      ko.after(["Stealth Rock", "Leftovers recovery"]),
      DESCRIPTION_PT_BR.reducedBy("Occa Berry"),
      DESCRIPTION_PT_BR.staminaConsidered(),
      DESCRIPTION_PT_BR.overTurns(2),
      DESCRIPTION_PT_BR.and,
      DESCRIPTION_PT_BR.worstMoveEver
    ]

    expect(texts).toEqual([
      "OHKO",
      "2HKO",
      "KO em 3 turnos",
      "aprox. ",
      "",
      "8HKO possível",
      "2HKO garantido",
      "75% de chance de 2HKO",
      "sem KO",
      "10HKO ou mais",
      " após Stealth Rock e recuperação de Leftovers",
      " reduzido por Occa Berry",
      " (com Stamina)",
      " em 2 turnos",
      "E",
      "talvez o pior golpe da história"
    ])
  })
})
