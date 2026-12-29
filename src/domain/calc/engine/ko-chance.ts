import { Field } from "@calc/model/field"
import { Move } from "@calc/model/move"
import { Pokemon } from "@calc/model/pokemon"
import { Damage, DEFAULT_ROLL_INDEX, extractDamageSubArrays } from "@calc/model/result"
import { capFirstRow, capRow, endureCap } from "@calc/engine/endure"
import { RawDesc } from "@data/types"
import { computeDamageWithoutBerry, consumeBerryIfTriggered, getBerryRecovery } from "@calc/engine/berry"
import { getEndOfTurn, getHazards } from "@calc/engine/end-of-turn"
import { afterHits } from "@calc/engine/hit-reactions"
import { HpPathInput, walkHpPath } from "@calc/engine/hp-path"
import { error, roundChance } from "@calc/engine/description-text"
import { KoPhrases } from "@calc/engine/ko-phrases"
import { descriptionLanguage } from "@calc/engine/description-language"
import { Language } from "@data/i18n/localized-names"

type KOChanceResult = { chance: number; berryConsumed: boolean; anyBerryConsumed: boolean; firstBerryTurn?: number }

const EXACT_SEARCH_WITHOUT_MEMO = 4

export type LaterHits = { afterFirstHit?: Damage; perHit?: Damage[]; perHitAtFullHp?: Damage[]; rowsAtFullHp?: number[][] }

type ComputeKOChanceParams = {
  damage: number[]
  hp: number
  eot: number
  hits: number
  timesUsed: number
  maxHP: number
  toxicCounter: number
  berryRecovery: number
  berryThreshold: number
  berryConsumed?: boolean
  damageWithoutBerry?: number[]
  damageAfterFirstHit?: number[]
  damagePerHit?: number[][]
  damagePerHitAtFullHp?: number[][]
  alternatingProtect?: boolean
  memo?: Map<string, KOChanceResult>
}

type KOChanceTextContext = {
  hazardsTexts: string[]
  eotTexts: string[]
  berryText: string
  qualifier: string
  alternatingProtect: boolean
  phrases: KoPhrases
}

type KOChanceTextParams = {
  chanceWithoutEot: number | undefined
  chanceWithEot: number | undefined
  n: number
  multipleTurns?: boolean
  berryRelevant: boolean
  firstBerryTurn?: number
  anyBerryConsumed?: boolean
}

function formatKOChanceText(ctx: KOChanceTextContext, params: KOChanceTextParams) {
  const { hazardsTexts, eotTexts, berryText, alternatingProtect, phrases } = ctx
  const qualifier = phrases.qualifier(ctx.qualifier)
  const { chanceWithoutEot, chanceWithEot, n, multipleTurns = false, berryRelevant, firstBerryTurn, anyBerryConsumed = false } = params

  const combinedTexts = hazardsTexts.concat(eotTexts)

  if (berryRelevant && berryText) {
    combinedTexts.push(berryText)
  }

  const hazardsText = hazardsTexts.length > 0 ? phrases.after(hazardsTexts) : ""
  const afterText = combinedTexts.length > 0 ? phrases.afterEndOfTurn(combinedTexts) : ""
  const afterTextNoHazards = eotTexts.length > 0 || (berryRelevant && berryText) ? phrases.afterEndOfTurn(berryRelevant && berryText ? eotTexts.concat([berryText]) : eotTexts) : ""
  const showsProtects = alternatingProtect && n > 1 && eotTexts.length > 0
  const KOTurnText = showsProtects && multipleTurns ? phrases.koUses(n) : phrases.koTurn(n, multipleTurns)

  let text = qualifier
  let chance = undefined

  if (chanceWithoutEot === undefined || chanceWithEot === undefined) {
    text += `${phrases.possible(KOTurnText)}${afterText}`
  } else if (chanceWithoutEot + chanceWithEot === 0) {
    chance = 0
    text += phrases.notAKo
  } else if (chanceWithoutEot === 1) {
    chance = chanceWithoutEot
    text = `${phrases.guaranteed("OHKO")}${hazardsText}`
  } else if (chanceWithoutEot > 0) {
    chance = chanceWithEot

    if (chanceWithEot === 1) {
      text += `${phrases.chance(roundChance(chanceWithoutEot), KOTurnText)}${hazardsText} (${phrases.guaranteed(KOTurnText)}${afterTextNoHazards})`
    } else if (chanceWithEot > chanceWithoutEot) {
      text += `${phrases.chance(roundChance(chanceWithoutEot), KOTurnText)}${hazardsText} (${qualifier}${phrases.chance(roundChance(chanceWithEot), KOTurnText)}${afterTextNoHazards})`
    } else {
      text += `${phrases.chance(roundChance(chanceWithoutEot), KOTurnText)}${hazardsText}`
    }
  } else {
    chance = chanceWithEot

    if (chanceWithEot === 1) {
      text = `${phrases.guaranteed(KOTurnText)}${afterText}`
    } else {
      text += `${phrases.chance(roundChance(chanceWithEot), KOTurnText)}${afterText}`
    }
  }

  if (showsProtects && chance !== 0) {
    text += phrases.protects(n)
  }

  return { chance, n, text, berryConsumed: berryRelevant, anyBerryConsumed, firstBerryTurn }
}

export function getKOChance(attacker: Pokemon, defender: Pokemon, move: Move, field: Field, damageObj: Damage, rawDesc: RawDesc, later: LaterHits = {}, language: Language = "en") {
  const phrases = descriptionLanguage(language).ko
  const [damage, approximate] = combine(damageObj)
  const damageAfterFirstHit = later.afterFirstHit ? combine(later.afterFirstHit)[0] : undefined
  const damagePerHit = later.perHit?.map(d => combine(d)[0])
  const damagePerHitAtFullHp = later.perHitAtFullHp?.map(d => combine(d)[0])

  if (isNaN(damage[0])) {
    error("damage[0] must be a number.")
  }

  if (damage[damage.length - 1] === 0) {
    error("damage[damage.length - 1] === 0.")
  }

  const hazards = getHazards(defender, field.defenderSide)
  const cap = endureCap(defender, defender.currentHp() - hazards.damage)
  const firstHit = extractDamageSubArrays(damageObj).length === 1 ? capRow(damage, cap) : damage

  if (firstHit[0] >= defender.maxHp() && move.timesUsed === 1 && move.hits === 1) {
    return { chance: 1, n: 1, text: phrases.guaranteed("OHKO"), berryConsumed: false }
  }

  const afterFirstHit = afterHits([{ attacker, move, damage: damageObj }], defender, field)
  const eot = getEndOfTurn(attacker, afterFirstHit.defender, move, afterFirstHit.field)
  const toxicCounter = defender.hasStatus("tox") && !defender.hasAbility("Magic Guard", "Poison Heal") ? defender.toxicCounter : 0
  const alternatingProtect = field.defenderSide.isAlternatingProtect

  const qualifier = approximate && move.timesUsed === 1 ? "approx. " : ""

  const { recovery: berryRecovery, threshold: berryThreshold } = getBerryRecovery(attacker, afterFirstHit.defender, move, field)

  let berryText = ""

  if (berryRecovery > 0) {
    berryText = defender.item + " recovery"
  }

  const damageWithoutBerry = computeDamageWithoutBerry(damageObj, rawDesc, move, defender)
  const endured = firstHit !== damage
  const laterDamage = endured ? (damageAfterFirstHit ?? damageWithoutBerry ?? damage) : damageAfterFirstHit
  const predictedLaterDamage = endured ? (damageAfterFirstHit ?? damage) : damageAfterFirstHit

  const textContext: KOChanceTextContext = { hazardsTexts: hazards.texts, eotTexts: eot.texts, berryText, qualifier, alternatingProtect, phrases }
  const KOChance = (params: KOChanceTextParams) => formatKOChanceText(textContext, params)

  if (move.timesUsed === 1) {
    const hits = move.timesUsed
    let hasOHKOChance = false

    if (move.hits > 1 && hits === 1 && damageObj && Array.isArray(damageObj) && Array.isArray(damageObj[0])) {
      const damageMatrix = capFirstRow(damageObj as number[][], cap)

      if (damageMatrix.length > 1) {
        const res = computeMultiHitKOChance(damageMatrix, defender.currentHp() - hazards.damage, 0, defender.maxHp(), berryRecovery, berryThreshold)
        const resWithEot = computeMultiHitKOChance(damageMatrix, defender.currentHp() - hazards.damage, eot.damage, defender.maxHp(), berryRecovery, berryThreshold, damageMatrix.length, toxicCounter)

        if (res.chance + resWithEot.chance > 0) {
          return KOChance({
            chanceWithoutEot: res.chance,
            chanceWithEot: resWithEot.chance,
            n: 1,
            berryRelevant: res.berryConsumed || resWithEot.berryConsumed,
            firstBerryTurn: res.firstBerryTurn || resWithEot.firstBerryTurn,
            anyBerryConsumed: res.anyBerryConsumed || resWithEot.anyBerryConsumed
          })
        }

        hasOHKOChance = true
      }
    }

    if (!hasOHKOChance) {
      const res = computeKOChance({ damage: firstHit, hp: defender.currentHp() - hazards.damage, eot: 0, hits, timesUsed: 1, maxHP: defender.maxHp(), toxicCounter: 0, berryRecovery, berryThreshold, damageWithoutBerry })
      const resWithEot = computeKOChance({ damage: firstHit, hp: defender.currentHp() - hazards.damage, eot: eot.damage, hits, timesUsed: 1, maxHP: defender.maxHp(), toxicCounter, berryRecovery, berryThreshold, damageWithoutBerry })

      if (res.chance + resWithEot.chance > 0) {
        return KOChance({
          chanceWithoutEot: res.chance,
          chanceWithEot: resWithEot.chance,
          n: 1,
          berryRelevant: res.berryConsumed || resWithEot.berryConsumed,
          firstBerryTurn: res.firstBerryTurn || resWithEot.firstBerryTurn,
          anyBerryConsumed: res.anyBerryConsumed || resWithEot.anyBerryConsumed
        })
      }
    }

    for (let i = 2; i <= 4; i++) {
      const res = computeKOChance({
        damage: firstHit,
        hp: defender.currentHp() - hazards.damage,
        eot: eot.damage,
        hits: i,
        timesUsed: 1,
        maxHP: defender.maxHp(),
        toxicCounter,
        berryRecovery,
        berryThreshold,
        damageWithoutBerry,
        damageAfterFirstHit: laterDamage,
        damagePerHit,
        damagePerHitAtFullHp,
        alternatingProtect
      })

      if (res.chance > 0) {
        return KOChance({
          chanceWithoutEot: 0,
          chanceWithEot: res.chance,
          n: i,
          berryRelevant: res.berryConsumed,
          firstBerryTurn: res.firstBerryTurn,
          anyBerryConsumed: res.anyBerryConsumed
        })
      }
    }

    if (later.perHit && later.perHitAtFullHp) {
      const path = laterHitsPath(damageObj, later.perHit, later.perHitAtFullHp, { hp: defender.currentHp() - hazards.damage, maxHp: defender.maxHp(), eot: eot.damage, toxicCounter, berryRecovery, berryThreshold, alternatingProtect, endureCap: cap })

      for (let i = 5; i <= 9; i++) {
        if (path(0, i)) return KOChance({ chanceWithoutEot: 0, chanceWithEot: 1, n: i, berryRelevant: berryRecovery > 0 })
        if (path(DEFAULT_ROLL_INDEX, i)) return KOChance({ chanceWithoutEot: undefined, chanceWithEot: undefined, n: i, berryRelevant: berryRecovery > 0 })
      }
    }

    for (let i = 5; i <= 9 && !later.perHitAtFullHp; i++) {
      const totalMin = predictTotal(
        firstHit[0],
        eot.damage,
        i,
        toxicCounter,
        defender.maxHp(),
        alternatingProtect,
        predictedLaterDamage?.[0],
        damagePerHit?.map(d => d[0])
      )
      const requiredHP = defender.currentHp() - hazards.damage

      if (totalMin >= requiredHP + berryRecovery) {
        return KOChance({ chanceWithoutEot: 0, chanceWithEot: 1, n: i, berryRelevant: berryRecovery > 0 })
      } else if (
        predictTotal(
          firstHit[firstHit.length - 1],
          eot.damage,
          i,
          toxicCounter,
          defender.maxHp(),
          alternatingProtect,
          predictedLaterDamage?.[predictedLaterDamage.length - 1],
          damagePerHit?.map(d => d[d.length - 1])
        ) >=
        requiredHP + berryRecovery
      ) {
        return KOChance({ chanceWithoutEot: undefined, chanceWithEot: undefined, n: i, berryRelevant: berryRecovery > 0 })
      }
    }
  } else {
    const timesUsed = move.timesUsed
    const res = multiTurnKOChance(damageObj, move, { hp: defender.currentHp() - hazards.damage, maxHp: defender.maxHp(), eot: eot.damage, toxicCounter, berryRecovery, berryThreshold, alternatingProtect, endureCap: cap }, later)

    return KOChance({ chanceWithoutEot: 0, chanceWithEot: res.chance, n: timesUsed, multipleTurns: true, berryRelevant: res.berryConsumed, firstBerryTurn: res.firstBerryTurn, anyBerryConsumed: res.anyBerryConsumed })
  }

  return { chance: 0, n: 0, text: "", berryConsumed: false, anyBerryConsumed: false, firstBerryTurn: undefined }
}

function multiTurnKOChance(damageObj: Damage, move: Move, base: PathBase, later: LaterHits, turns = move.timesUsed, rollIndex = DEFAULT_ROLL_INDEX): KOChanceResult {
  const allRows = extractDamageSubArrays(damageObj)
  const rowsPerTurn = allRows.length / move.timesUsed
  const keep = turns * rowsPerTurn
  const rows = capFirstRow(
    allRows.slice(0, keep).map(row => truncateToRoll(row, rollIndex)),
    base.endureCap
  )
  const rowsAtFullHp =
    later.rowsAtFullHp &&
    capFirstRow(
      later.rowsAtFullHp.slice(0, keep).map(row => truncateToRoll(row, rollIndex)),
      base.endureCap
    )

  return computeMultiHitKOChance(rows, base.hp, base.eot, base.maxHp, base.berryRecovery, base.berryThreshold, rowsPerTurn, base.toxicCounter, [], rowsAtFullHp, continuesEachUse(rows.length, rowsPerTurn), base.alternatingProtect)
}

export function continuesEachUse(rows: number, rowsPerUse: number): boolean[] {
  return Array.from({ length: rows }, (_, row) => row % rowsPerUse !== 0)
}

type PathBase = { hp: number; maxHp: number; eot: number; toxicCounter: number; berryRecovery: number; berryThreshold: number; alternatingProtect: boolean; endureCap?: number }

function laterHitsPath(damageObj: Damage, perHit: Damage[], perHitAtFullHp: Damage[], base: PathBase): (rollIndex: number, hits: number) => boolean {
  const first = extractDamageSubArrays(damageObj)
  const input: HpPathInput = {
    rows: capFirstRow([first, ...perHit.map(extractDamageSubArrays)].flat(), base.endureCap),
    fullHpRows: capFirstRow([first, ...perHitAtFullHp.map(extractDamageSubArrays)].flat(), base.endureCap),
    continuesUse: continuesEachUse(first.length * (perHit.length + 1), first.length),
    rowsPerTurn: first.length,
    hp: base.hp,
    maxHp: base.maxHp,
    eot: base.eot,
    toxicDamageForTurn: turn => (base.toxicCounter > 0 ? toxicDamageAtStage(base.toxicCounter + turn - 1, base.maxHp) : 0),
    berryRecovery: base.berryRecovery,
    berryThreshold: base.berryThreshold,
    alternatingProtect: base.alternatingProtect
  }

  return (rollIndex, hits) =>
    walkHpPath(input, rollIndex)
      .turns.slice(0, hits)
      .some(turn => turn.hp <= 0)
}

export function truncateToRoll(damage: number[], rollIndex: number): number[] {
  if (rollIndex >= DEFAULT_ROLL_INDEX) {
    return damage
  }

  const keep = Math.max(1, Math.ceil((damage.length * (rollIndex + 1)) / (DEFAULT_ROLL_INDEX + 1)))

  return damage.slice(0, keep)
}

export function getSurvivesHits(attacker: Pokemon, defender: Pokemon, move: Move, field: Field, damageObj: Damage, rawDesc: RawDesc, hits: number, rollIndex: number, later: LaterHits = {}): boolean {
  return getKOChanceWithin(attacker, defender, move, field, damageObj, rawDesc, hits, rollIndex, later, true) === 0
}

export function getKOChanceWithin(attacker: Pokemon, defender: Pokemon, move: Move, field: Field, damageObj: Damage, rawDesc: RawDesc, hits: number, rollIndex: number, later: LaterHits, stopAtFirstKO = false): number {
  const [combined] = combine(damageObj)
  const damage = truncateToRoll(combined, rollIndex)
  const damageAfterFirstHit = later.afterFirstHit ? truncateToRoll(combine(later.afterFirstHit)[0], rollIndex) : undefined
  const damagePerHit = later.perHit?.map(d => truncateToRoll(combine(d)[0], rollIndex))
  const damagePerHitAtFullHp = later.perHitAtFullHp?.map(d => truncateToRoll(combine(d)[0], rollIndex))

  if (damage[damage.length - 1] === 0) {
    return 0
  }

  if (hits < 1) {
    return 0
  }

  if (move.timesUsed !== 1) {
    const hazards = getHazards(defender, field.defenderSide)
    const afterFirstHit = afterHits([{ attacker, move, damage: damageObj }], defender, field)
    const berry = getBerryRecovery(attacker, afterFirstHit.defender, move, field)
    const toxicCounter = defender.hasStatus("tox") && !defender.hasAbility("Magic Guard", "Poison Heal") ? defender.toxicCounter : 0
    const base = {
      hp: defender.currentHp() - hazards.damage,
      maxHp: defender.maxHp(),
      eot: getEndOfTurn(attacker, afterFirstHit.defender, move, afterFirstHit.field).damage,
      toxicCounter,
      berryRecovery: berry.recovery,
      berryThreshold: berry.threshold,
      alternatingProtect: field.defenderSide.isAlternatingProtect
    }

    return multiTurnKOChance(damageObj, move, base, later, hits, rollIndex).chance
  }

  if (damage[0] >= defender.maxHp() && move.hits === 1) {
    return 1
  }

  const hazards = getHazards(defender, field.defenderSide)
  const afterFirstHit = afterHits([{ attacker, move, damage: damageObj }], defender, field)
  const eot = getEndOfTurn(attacker, afterFirstHit.defender, move, afterFirstHit.field)
  const toxicCounter = defender.hasStatus("tox") && !defender.hasAbility("Magic Guard", "Poison Heal") ? defender.toxicCounter : 0
  const alternatingProtect = field.defenderSide.isAlternatingProtect

  const { recovery: berryRecovery, threshold: berryThreshold } = getBerryRecovery(attacker, afterFirstHit.defender, move, field)
  const rawDamageWithoutBerry = computeDamageWithoutBerry(damageObj, rawDesc, move, defender)
  const damageWithoutBerry = rawDamageWithoutBerry ? truncateToRoll(rawDamageWithoutBerry, rollIndex) : rawDamageWithoutBerry

  const maxHP = defender.maxHp()
  const hp = defender.currentHp() - hazards.damage

  const memo = hits > EXACT_SEARCH_WITHOUT_MEMO ? new Map<string, KOChanceResult>() : undefined

  let hasOHKOChance = false
  let chance = 0

  if (move.hits > 1 && damageObj && Array.isArray(damageObj) && Array.isArray(damageObj[0])) {
    const damageMatrix = (damageObj as number[][]).map(row => truncateToRoll(row, rollIndex))

    if (damageMatrix.length > 1) {
      const res = computeMultiHitKOChance(damageMatrix, hp, 0, maxHP, berryRecovery, berryThreshold)
      const resWithEot = computeMultiHitKOChance(damageMatrix, hp, eot.damage, maxHP, berryRecovery, berryThreshold, damageMatrix.length, toxicCounter)

      chance = Math.max(res.chance, resWithEot.chance)

      if (chance > 0 && stopAtFirstKO) {
        return chance
      }

      hasOHKOChance = true
    }
  }

  if (!hasOHKOChance) {
    const res = computeKOChance({ damage, hp, eot: 0, hits: 1, timesUsed: 1, maxHP, toxicCounter: 0, berryRecovery, berryThreshold, damageWithoutBerry, memo })
    const resWithEot = computeKOChance({ damage, hp, eot: eot.damage, hits: 1, timesUsed: 1, maxHP, toxicCounter, berryRecovery, berryThreshold, damageWithoutBerry, memo })

    chance = Math.max(res.chance, resWithEot.chance)

    if (chance > 0 && stopAtFirstKO) {
      return chance
    }
  }

  if (damageCannotProgress(damage, alternatingProtect ? eot.damage * 2 : eot.damage, toxicCounter, damageAfterFirstHit, damagePerHit, damageWithoutBerry)) {
    return chance
  }

  for (let i = 2; i <= hits; i++) {
    const res = computeKOChance({ damage, hp, eot: eot.damage, hits: i, timesUsed: 1, maxHP, toxicCounter, berryRecovery, berryThreshold, damageWithoutBerry, damageAfterFirstHit, damagePerHit, damagePerHitAtFullHp, alternatingProtect, memo })

    chance = Math.max(chance, res.chance)

    if (chance > 0 && stopAtFirstKO) {
      return chance
    }
  }

  return chance
}

function damageCannotProgress(damage: number[], eot: number, toxicCounter: number, damageAfterFirstHit?: number[], damagePerHit?: number[][], damageWithoutBerry?: number[]): boolean {
  if (toxicCounter > 0) return false
  if (damageAfterFirstHit || damagePerHit) return false

  const sustained = damageWithoutBerry ? Math.max(damage[damage.length - 1], damageWithoutBerry[damageWithoutBerry.length - 1]) : damage[damage.length - 1]

  return sustained - eot <= 0
}

type HPState = Map<number, number>

type MultiHitAccumulator = { koChance: number; berryConsumedInKO: boolean; anyBerryConsumed: boolean; firstBerryTurn?: number }

function addToState(state: HPState, hp: number, prob: number) {
  state.set(hp, (state.get(hp) || 0) + prob)
}

type HPStates = { state: HPState; stateBerry: HPState }

function applyDamageRow(states: HPStates, rows: { normal: number[]; afterBerry: number[] }, maxHP: number, recovery: number, threshold: number, turn: number, acc: MultiHitAccumulator): HPStates {
  const nextState = new Map<number, number>()
  const nextStateBerry = new Map<number, number>()

  for (const [currentHP, currentProb] of states.state) {
    for (const dmg of rows.normal) {
      let nextHP = currentHP - dmg
      const prob = currentProb / rows.normal.length

      const berry = consumeBerryIfTriggered(nextHP, maxHP, recovery, threshold)

      if (berry.consumed) {
        nextHP = berry.hp

        addToState(nextStateBerry, nextHP, prob)
        acc.anyBerryConsumed = true

        if (acc.firstBerryTurn === undefined) {
          acc.firstBerryTurn = turn
        }
      } else if (nextHP <= 0) {
        acc.koChance += prob
      } else {
        addToState(nextState, nextHP, prob)
      }
    }
  }

  for (const [currentHP, currentProb] of states.stateBerry) {
    for (const dmg of rows.afterBerry) {
      const nextHP = currentHP - dmg
      const prob = currentProb / rows.afterBerry.length

      if (nextHP <= 0) {
        acc.koChance += prob
        acc.berryConsumedInKO = true
      } else {
        addToState(nextStateBerry, nextHP, prob)
      }
    }
  }

  return { state: nextState, stateBerry: nextStateBerry }
}

function takeFullHp(states: HPStates, maxHP: number): HPStates | undefined {
  if (!states.state.has(maxHP) && !states.stateBerry.has(maxHP)) return undefined

  const taken: HPStates = { state: new Map<number, number>(), stateBerry: new Map<number, number>() }

  for (const key of ["state", "stateBerry"] as const) {
    const prob = states[key].get(maxHP)

    if (prob !== undefined) {
      taken[key].set(maxHP, prob)
      states[key].delete(maxHP)
    }
  }

  return taken
}

function mergeStates(target: HPStates, source: HPStates): void {
  source.state.forEach((prob, hp) => addToState(target.state, hp, prob))
  source.stateBerry.forEach((prob, hp) => addToState(target.stateBerry, hp, prob))
}

function applyEndOfTurn(state: HPState, stateBerry: HPState, eot: number, toxicDamage: number, maxHP: number, acc: MultiHitAccumulator): { nextState: HPState; nextStateBerry: HPState } {
  const nextState = new Map<number, number>()
  const nextStateBerry = new Map<number, number>()

  for (const [currentHP, currentProb] of state) {
    const nextHP = hpAfterEndOfTurn(currentHP, eot, toxicDamage, maxHP)

    if (nextHP <= 0) {
      acc.koChance += currentProb
    } else {
      addToState(nextState, nextHP, currentProb)
    }
  }

  for (const [currentHP, currentProb] of stateBerry) {
    const nextHP = hpAfterEndOfTurn(currentHP, eot, toxicDamage, maxHP)

    if (nextHP <= 0) {
      acc.koChance += currentProb
      acc.berryConsumedInKO = true
    } else {
      addToState(nextStateBerry, nextHP, currentProb)
    }
  }

  return { nextState, nextStateBerry }
}

function hpAfterEndOfTurn(currentHP: number, eot: number, toxicDamage: number, maxHP: number): number {
  return Math.min(currentHP + eot, maxHP) - toxicDamage
}

export function computeMultiHitKOChance(
  damageMatrix: number[][],
  hp: number,
  eot: number,
  maxHP: number,
  berryRecovery: number | number[],
  berryThreshold: number | number[],
  rowsPerTurn?: number,
  toxicCounter = 0,
  damageAfterBerryByRow: (number[] | undefined)[] = [],
  damageAtFullHpByRow: number[][] = [],
  continuesUse: boolean[] = [],
  alternatingProtect = false,
  toxicMaxHP = maxHP
): KOChanceResult {
  let state: HPState = new Map<number, number>()
  let stateBerry: HPState = new Map<number, number>()

  const startHP = Math.min(maxHP, Math.max(0, hp))

  if (startHP <= 0) {
    return { chance: 1, berryConsumed: false, anyBerryConsumed: false }
  }

  state.set(startHP, 1)

  const recoveryByRow = Array.isArray(berryRecovery) ? berryRecovery : damageMatrix.map(() => berryRecovery)
  const thresholdByRow = Array.isArray(berryThreshold) ? berryThreshold : damageMatrix.map(() => berryThreshold)

  const acc: MultiHitAccumulator = { koChance: 0, berryConsumedInKO: false, anyBerryConsumed: false, firstBerryTurn: undefined }
  let useAtFullHp: HPStates | undefined

  for (let i = 0; i < damageMatrix.length; i++) {
    const damageRow = damageMatrix[i]
    let states: HPStates = { state, stateBerry }

    if (!continuesUse[i]) useAtFullHp = damageAtFullHpByRow[i] ? takeFullHp(states, maxHP) : undefined

    states = applyDamageRow(states, { normal: damageRow, afterBerry: damageAfterBerryByRow[i] ?? damageRow }, maxHP, recoveryByRow[i], thresholdByRow[i], i + 1, acc)

    if (useAtFullHp) {
      const fullHpRow = damageAtFullHpByRow[i]

      useAtFullHp = applyDamageRow(useAtFullHp, { normal: fullHpRow, afterBerry: fullHpRow }, maxHP, recoveryByRow[i], thresholdByRow[i], i + 1, acc)

      if (!continuesUse[i + 1]) {
        mergeStates(states, useAtFullHp)
        useAtFullHp = undefined
      }
    }

    ;({ state, stateBerry } = states)

    if (rowsPerTurn && (i + 1) % rowsPerTurn === 0) {
      const ticks = alternatingProtect && i + 1 < damageMatrix.length ? 2 : 1

      for (let tick = 0; tick < ticks; tick++) {
        let toxicDamage = 0

        if (toxicCounter > 0) {
          toxicDamage = toxicDamageAtStage(toxicCounter, toxicMaxHP)
          toxicCounter++
        }

        if (eot !== 0 || toxicDamage !== 0) {
          ;({ nextState: state, nextStateBerry: stateBerry } = applyEndOfTurn(state, stateBerry, eot, toxicDamage, maxHP, acc))
        }
      }
    }
  }

  if (!rowsPerTurn && eot !== 0) {
    const finalState = new Map<number, number>()
    const finalStateBerry = new Map<number, number>()

    for (const [currentHP, currentProb] of state) {
      const nextHP = currentHP + eot
      const berry = consumeBerryIfTriggered(nextHP, maxHP, recoveryByRow[0], thresholdByRow[0])

      if (nextHP <= 0) {
        acc.koChance += currentProb
      } else if (berry.consumed) {
        acc.anyBerryConsumed = true

        if (acc.firstBerryTurn === undefined) {
          acc.firstBerryTurn = 1
        }

        addToState(finalStateBerry, berry.hp, currentProb)
      } else {
        addToState(finalState, Math.min(nextHP, maxHP), currentProb)
      }
    }

    for (const [currentHP, currentProb] of stateBerry) {
      const nextHP = currentHP + eot

      if (nextHP <= 0) {
        acc.koChance += currentProb
        acc.berryConsumedInKO = true
      } else {
        addToState(finalStateBerry, Math.min(maxHP, nextHP), currentProb)
      }
    }
  }

  return { chance: acc.koChance, berryConsumed: acc.berryConsumedInKO, anyBerryConsumed: acc.anyBerryConsumed, firstBerryTurn: acc.firstBerryTurn }
}

const MAX_TOXIC_STAGE = 15

export function toxicDamageAtStage(toxicCounter: number, maxHP: number): number {
  return Math.max(1, Math.floor(maxHP / 16)) * Math.min(toxicCounter, MAX_TOXIC_STAGE)
}

function combineTwo(dist1: number[], dist2: number[]): number[] {
  return dist1.flatMap(val1 => dist2.map(val2 => val1 + val2)).sort((a, b) => a - b)
}

type Multiset = { values: number[]; counts: number[]; total: number }

function toMultiset(damage: number[]): Multiset {
  const occurrences = new Map<number, number>()

  for (const value of damage) {
    occurrences.set(value, (occurrences.get(value) ?? 0) + 1)
  }

  const values = [...occurrences.keys()].sort((a, b) => a - b)

  return { values, counts: values.map(value => occurrences.get(value)!), total: damage.length }
}

function convolveMultiset(multiset: Multiset, distribution: number[]): Multiset {
  const other = toMultiset(distribution)
  const occurrences = new Map<number, number>()

  for (let i = 0; i < multiset.values.length; i++) {
    const value = multiset.values[i]
    const count = multiset.counts[i]

    for (let j = 0; j < other.values.length; j++) {
      const sum = value + other.values[j]

      occurrences.set(sum, (occurrences.get(sum) ?? 0) + count * other.counts[j])
    }
  }

  const values = [...occurrences.keys()].sort((a, b) => a - b)

  return { values, counts: values.map(value => occurrences.get(value)!), total: multiset.total * other.total }
}

function reduceMultiset(multiset: Multiset, scaleValue: number): number[] {
  const cumulative: number[] = []

  let running = 0

  for (const count of multiset.counts) {
    running += count
    cumulative.push(running)
  }

  const valueAt = (index: number): number => {
    let low = 0
    let high = cumulative.length - 1

    while (low < high) {
      const middle = (low + high) >> 1

      if (index < cumulative[middle]) {
        high = middle
      } else {
        low = middle + 1
      }
    }

    return multiset.values[low]
  }

  const newLength = multiset.total / scaleValue
  const reduced = []
  reduced[0] = valueAt(0)
  reduced[newLength - 1] = valueAt(multiset.total - 1)

  for (let i = 1; i < newLength - 1; i++) {
    reduced[i] = valueAt(Math.round(i * scaleValue + scaleValue / 2))
  }

  return reduced
}

function combineDistributions(dists: number[][]): [number[], boolean] {
  const numRolls = dists[0].length
  const numAccuracy = numRolls === 16 && dists.length === 3 ? 3 : 2

  let combined = [0]
  let index = 0

  for (; index < dists.length && index < numAccuracy; index++) {
    combined = combineTwo(combined, dists[index])
  }

  if (index >= dists.length) {
    return [combined, false]
  }

  let multiset = toMultiset(combined)

  for (; index < dists.length; index++) {
    const distribution = dists[index]

    multiset = convolveMultiset(multiset, distribution)
    combined = reduceMultiset(multiset, distribution.length)
    multiset = toMultiset(combined)
  }

  return [combined, true]
}

const combineCache = new WeakMap<object, [number[], boolean]>()

export function combine(damage: Damage): [number[], boolean] {
  if (typeof damage === "number") {
    return [[damage], false]
  }

  const cached = combineCache.get(damage)

  if (cached) {
    return cached
  }

  const computed = computeCombine(damage)
  combineCache.set(damage, computed)

  return computed
}

function computeCombine(damage: Damage): [number[], boolean] {
  const damageArray = damage as number[] | number[][]

  if (damageArray.length >= 16 && typeof damageArray[0] === "number") {
    return [damageArray as number[], false]
  }

  if (typeof damageArray[0] === "number" && typeof damageArray[1] === "number") {
    return [[(damageArray[0] as number) + (damageArray[1] as number)], false]
  }

  return combineDistributions(damageArray as number[][])
}

type WeightedDamage = { values: number[]; counts: number[]; total: number }

const weightedCache = new WeakMap<number[], WeightedDamage>()

const damageArrayIds = new WeakMap<number[], number>()

let nextDamageArrayId = 0

function damageArrayId(damage: number[]): number {
  const existing = damageArrayIds.get(damage)

  if (existing !== undefined) {
    return existing
  }

  const id = nextDamageArrayId++
  damageArrayIds.set(damage, id)

  return id
}

function toWeighted(damage: number[]): WeightedDamage {
  const cached = weightedCache.get(damage)

  if (cached) {
    return cached
  }

  const values: number[] = []
  const counts: number[] = []

  for (let i = 0; i < damage.length; i++) {
    if (i === 0 || damage[i] !== damage[i - 1]) {
      values.push(damage[i])
      counts.push(1)
    } else {
      counts[counts.length - 1]++
    }
  }

  const computed = { values, counts, total: damage.length }
  weightedCache.set(damage, computed)

  return computed
}

function computeKOChance(params: ComputeKOChanceParams): KOChanceResult {
  const { damage, hp, hits, timesUsed, maxHP, berryRecovery, berryThreshold, berryConsumed = false, damageWithoutBerry, damageAfterFirstHit, damagePerHit, damagePerHitAtFullHp, alternatingProtect = false, memo } = params
  let { eot, toxicCounter } = params

  const memoKey = memo ? `${damageArrayId(damage)}|${hp}|${hits}|${eot}|${toxicCounter}|${berryConsumed ? 1 : 0}|${alternatingProtect ? 1 : 0}` : ""
  const cached = memo?.get(memoKey)

  if (cached) {
    return cached
  }

  let toxicDamage = 0

  if (toxicCounter > 0) {
    toxicDamage = toxicDamageAtStage(toxicCounter, maxHP)
    toxicCounter++
  }

  const { values, counts, total } = toWeighted(damage)

  if (hits === 1) {
    if (eot - toxicDamage > 0) {
      eot = 0
      toxicDamage = 0
    }

    let totalChance = 0
    let anyBerryConsumed = false
    let berryConsumedInKO = false
    let firstBerryTurn: number | undefined

    for (let i = 0; i < values.length; i++) {
      let hpAfterDamage = hp - values[i]
      let consumedNow = berryConsumed

      if (!consumedNow) {
        const berry = consumeBerryIfTriggered(hpAfterDamage, maxHP, berryRecovery, berryThreshold)
        hpAfterDamage = berry.hp
        consumedNow = berry.consumed
      }

      if (consumedNow) {
        anyBerryConsumed = true

        if (firstBerryTurn === undefined) {
          firstBerryTurn = 1
        }
      }

      if (hpAfterEndOfTurn(hpAfterDamage, eot, toxicDamage, maxHP) <= 0) {
        totalChance += counts[i]

        if (consumedNow) {
          berryConsumedInKO = true
        }
      }
    }

    const single = { chance: totalChance / total, berryConsumed: berryConsumedInKO, anyBerryConsumed, firstBerryTurn }

    memo?.set(memoKey, single)

    return single
  }

  let sum = 0
  let anyBerryConsumed = false
  let berryConsumedInKO = false
  let firstBerryTurn: number | undefined

  const protectToxicDamage = alternatingProtect && toxicCounter > 0 ? toxicDamageAtStage(toxicCounter, maxHP) : 0
  const nextToxicCounter = protectToxicDamage > 0 ? toxicCounter + 1 : toxicCounter

  for (let i = 0; i < values.length; i++) {
    let hpAfterDamage = hp - values[i]
    let consumed = berryConsumed

    if (!consumed) {
      const berry = consumeBerryIfTriggered(hpAfterDamage, maxHP, berryRecovery, berryThreshold)
      hpAfterDamage = berry.hp
      consumed = berry.consumed
    }

    const hpAfterTurn = hpAfterEndOfTurn(hpAfterDamage, eot, toxicDamage, maxHP)
    const nextHp = alternatingProtect && hpAfterTurn > 0 ? hpAfterEndOfTurn(hpAfterTurn, eot, protectToxicDamage, maxHP) : hpAfterTurn
    const nextDamageAtFullHp = nextHp === maxHP ? damagePerHitAtFullHp?.[0] : undefined

    const result = computeKOChance({
      damage: nextDamageAtFullHp ?? (damagePerHit?.[0] || damageAfterFirstHit || damageWithoutBerry || damage),
      hp: nextHp,
      eot,
      hits: hits - 1,
      timesUsed,
      maxHP,
      toxicCounter: nextToxicCounter,
      berryRecovery,
      berryThreshold,
      berryConsumed: damageWithoutBerry ? true : consumed,
      damageWithoutBerry,
      damageAfterFirstHit,
      damagePerHit: damagePerHit ? damagePerHit.slice(1) : undefined,
      damagePerHitAtFullHp: damagePerHitAtFullHp?.slice(1),
      alternatingProtect,
      memo
    })

    let turn: number | undefined

    if (hp - values[i] <= berryThreshold) {
      turn = 1
    } else if (result.firstBerryTurn !== undefined) {
      turn = result.firstBerryTurn + 1
    }

    if (result.anyBerryConsumed) {
      anyBerryConsumed = true

      if (turn !== undefined && (firstBerryTurn === undefined || turn < firstBerryTurn)) {
        firstBerryTurn = turn
      }
    }

    if (result.berryConsumed) {
      berryConsumedInKO = true
    }

    sum += result.chance * counts[i]
  }

  const combined = { chance: sum / total, berryConsumed: berryConsumedInKO, anyBerryConsumed, firstBerryTurn }

  memo?.set(memoKey, combined)

  return combined
}

function predictTotal(damage: number, eot: number, hits: number, toxicCounter: number, maxHP: number, alternatingProtect: boolean, damageAfterFirstHit?: number, damagePerHit?: number[]) {
  const ticks = (alternatingProtect ? 2 : 1) * (hits - 1)
  let toxicDamage = 0
  let lastTurnEot = eot

  if (toxicCounter > 0) {
    for (let i = 0; i < ticks; i++) {
      toxicDamage += toxicDamageAtStage(toxicCounter + i, maxHP)
    }

    lastTurnEot -= toxicDamageAtStage(toxicCounter + ticks, maxHP)
  }

  const laterHits = damagePerHit ? damagePerHit.slice(0, hits - 1).reduce((total, hit) => total + hit, 0) : (damageAfterFirstHit ?? damage) * (hits - 1)
  let total = damage + laterHits - eot * ticks + toxicDamage

  if (lastTurnEot < 0) {
    total -= lastTurnEot
  }

  return total
}
