import { computed, linkedSignal, signal, WritableSignal } from "@angular/core"
import { KoThreshold, OptimizationStatus, SurvivalThreshold, TargetCoverage } from "@multicalc/sp-optimizer"
import { Stats } from "@multicalc/types"
import { formatBestEffortLabel, formatPendingAttackerLabel, formatPendingAttackerParts, formatUnprotectedLabel } from "@features/pokemon-build/utils/best-effort-label"
import { formatOffensiveBestEffortLabel, formatOutOfReachLabel, formatPendingTargetLabel, formatPendingTargetParts } from "@features/pokemon-build/utils/offensive-best-effort-label"
import { formatCostOf, formatKeptStatsLabel } from "@features/pokemon-build/utils/optimization-cost-label"
import { DEFENSIVE_THRESHOLD_OPTIONS, OFFENSIVE_THRESHOLD_OPTIONS, OptimizeMode } from "@features/pokemon-build/utils/optimize-mode"
import { formatSuccessChance, formatSurvivalChance, SUCCESS_CHANCE_OPTIONS } from "@features/pokemon-build/utils/success-chance"
import { AlternatingProtectSides } from "@features/pokemon-build/utils/alternating-protect"
import { Language, localizedName } from "@data/i18n/localized-names"
import { translateTo } from "@app/i18n/ui-text"

export type OptimizationCost = { pokemonId: string; name: string; sps: Stats; originalSps: Stats }

export type DefensiveOptimizationRequest = { updateNature: boolean; keepOffensiveSps: boolean; survivalThreshold: SurvivalThreshold }

export type OffensiveOptimizationRequest = { koThreshold: KoThreshold; keepOtherSps: boolean; updateNature: boolean; partnerKeepOtherSps: boolean; partnerUpdateNature: boolean }

export type GoalSentencePart = { key: string; kind: "text" | "goal" | "threshold" | "chance"; text: string }

export type SpOptimizerSource = {
  status: () => OptimizationStatus | "idle"
  koChance: () => number | null
  optimizedEvs: () => Stats | null
  optimizedNature: () => string | null
  coverage: () => TargetCoverage | null
  costs: () => OptimizationCost[]
  useSpsMode: () => boolean
  isSupported: () => boolean
  canOptimizeBulk: () => boolean
  canOptimizeDamage: () => boolean
  alternatingProtect: () => AlternatingProtectSides
  successChance: WritableSignal<string>
  language?: () => Language
}

export class SpOptimizer {
  readonly optimizeMode = signal<OptimizeMode>("bulk")
  readonly keepOffensiveSps = signal(false)
  readonly updateNature = signal(false)
  readonly partnerKeepOtherSps = signal(false)
  readonly partnerUpdateNature = signal(false)
  readonly originalEvs = signal<Stats>({ hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 })
  readonly originalNature = signal("")

  readonly isDamageMode = computed(() => {
    const canBulk = this.source.canOptimizeBulk()
    const canDamage = this.source.canOptimizeDamage()

    if (!canBulk && canDamage) return true
    if (canBulk && !canDamage) return false

    return this.optimizeMode() === "damage"
  })

  readonly survivalThreshold = linkedSignal<string>(() => (this.isDamageMode() ? "1" : "2"))

  readonly activeOptimizeMode = computed<OptimizeMode>(() => (this.isDamageMode() ? "damage" : "bulk"))

  readonly showModeToggle = computed(() => this.source.canOptimizeBulk() && this.source.canOptimizeDamage())

  readonly successChanceOptions = SUCCESS_CHANCE_OPTIONS

  readonly successChanceText = computed(() => this.source.successChance())

  readonly thresholdOptions = computed(() => (this.isDamageMode() ? OFFENSIVE_THRESHOLD_OPTIONS : DEFENSIVE_THRESHOLD_OPTIONS))

  readonly spLabel = computed(() => this.translate()(this.source.useSpsMode() ? "SPs" : "EVs"))

  readonly isBestEffort = computed(() => this.source.status() === "best-effort")

  readonly isSolutionNotNeeded = computed(() => this.source.status() === "not-needed")

  readonly showOptimizeOptions = computed(() => {
    if (!this.source.isSupported()) return false

    return !(this.source.optimizedEvs() !== null || this.isSolutionNotNeeded())
  })

  readonly showOptimizationSuccess = computed(() => this.source.isSupported() && this.source.optimizedEvs() !== null && !this.isSolutionNotNeeded())

  readonly showSolutionNotNeeded = computed(() => this.source.isSupported() && this.isSolutionNotNeeded())

  private readonly language = computed(() => this.source.language?.() ?? "en")

  private readonly translate = computed(() => translateTo(this.language()))

  readonly goalLabel = computed(() => this.translate()(this.isDamageMode() ? "KO" : "survive"))

  readonly goalSentence = computed(() => {
    const protect = this.alternatingProtectLabel() !== ""

    if (this.isDamageMode()) {
      return this.goalSentenceParts(protect ? "Spend the fewest {points} to {goal} the target with {threshold} {chance} of the time against alternating Protect" : "Spend the fewest {points} to {goal} the target with {threshold} {chance} of the time")
    }

    return this.goalSentenceParts(protect ? "Spend the fewest {points} to {goal} the attacker's {threshold} {chance} of the time with alternating Protect" : "Spend the fewest {points} to {goal} the attacker's {threshold} {chance} of the time")
  })

  readonly goalPhrase = computed(() => {
    const protect = this.alternatingProtectLabel() !== ""

    if (this.isDamageMode()) return this.goalSentenceParts(protect ? "{goal} the target with {threshold} {chance} of the time against alternating Protect" : "{goal} the target with {threshold} {chance} of the time")

    return this.goalSentenceParts(protect ? "{goal} the attacker's {threshold} {chance} of the time with alternating Protect" : "{goal} the attacker's {threshold} {chance} of the time")
  })

  private goalSentenceParts(text: string): GoalSentencePart[] {
    return this.translate()(text, { points: this.spLabel() })
      .split(/\{(goal|threshold|chance)\}/)
      .map((part, index): GoalSentencePart => (index % 2 === 1 ? { key: part, kind: part as GoalSentencePart["kind"], text: "" } : { key: `text-${index}`, kind: "text", text: part.trim() }))
      .filter(part => part.kind !== "text" || part.text !== "")
  }

  readonly alternatingProtectLabel = computed(() => {
    const sides = this.source.alternatingProtect()

    if (this.isDamageMode()) return sides.target ? this.translate()("against alternating Protect") : ""

    return sides.defending ? this.translate()("with alternating Protect") : ""
  })

  private readonly protectSuffix = computed(() => {
    const protect = this.alternatingProtectLabel()

    return protect ? ` ${protect}` : ""
  })

  readonly bestEffortLabel = computed(() => {
    const koChance = this.source.koChance() ?? 1
    const coverage = this.source.coverage()
    const covered = coverage?.covered ?? 0
    const total = coverage?.total ?? 1
    const bestTargetName = this.pokemonName(coverage?.bestTargetName ?? null)

    if (this.isDamageMode()) {
      return `${formatOffensiveBestEffortLabel(koChance, Number(this.survivalThreshold()), covered, total, bestTargetName, this.translate())}${this.successChanceSuffix()}${this.protectSuffix()}`
    }

    return `${formatBestEffortLabel(koChance, Number(this.survivalThreshold()), covered, total, bestTargetName, this.translate())}${this.successChanceSuffix()}${this.protectSuffix()}`
  })

  readonly impossibleLabel = computed(() => {
    const translate = this.translate()

    if (this.isDamageMode()) return translate("No spread reaches this KO")

    const coverage = this.source.coverage()

    return coverage?.bestTargetName && coverage.total > 1 ? translate("No spread survives {name}", { name: this.pokemonName(coverage.bestTargetName)! }) : translate("No spread survives this attack")
  })

  private readonly thresholdLabel = computed(() => {
    const threshold = Number(this.survivalThreshold())
    const translate = this.translate()

    if (this.isDamageMode()) return translate(threshold === 1 ? "OHKO" : `${threshold}HKO`)

    return translate(threshold === 2 ? "OHKO" : `${threshold - 1}HKO`)
  })

  readonly solutionNotNeededLabel = computed(() => {
    const hko = this.thresholdLabel()
    const suffix = this.successChanceSuffix()
    const points = this.spLabel()
    const translate = this.translate()
    const protect = this.alternatingProtectLabel()

    if (this.isDamageMode()) {
      return protect ? translate("Already reaches the {hko}{suffix} against alternating Protect with no {points}", { hko, suffix, points }) : translate("Already reaches the {hko}{suffix} with no {points}", { hko, suffix, points })
    }

    const coverage = this.source.coverage()

    if (coverage && coverage.total > 1 && coverage.covered < coverage.total) {
      return protect
        ? translate("Already survives {covered} of {total} attackers{suffix} with alternating Protect and no {points}", { covered: coverage.covered, total: coverage.total, suffix, points })
        : translate("Already survives {covered} of {total} attackers{suffix} with no {points}", { covered: coverage.covered, total: coverage.total, suffix, points })
    }

    return protect ? translate("Already survives the {hko}{suffix} with alternating Protect and no {points}", { hko, suffix, points }) : translate("Already survives the {hko}{suffix} with no {points}", { hko, suffix, points })
  })

  readonly optimizationVerdictLabel = computed(() => {
    if (this.isBestEffort()) return this.bestEffortLabel()

    return `${this.reachedVerdictLabel()}${this.successChanceSuffix()}${this.protectSuffix()}`
  })

  private readonly reachedVerdictLabel = computed(() => {
    const hko = this.thresholdLabel()
    const coverage = this.source.coverage()
    const total = coverage?.total ?? 1
    const covered = coverage?.covered ?? total
    const translate = this.translate()

    if (this.isDamageMode()) {
      return total > 1 ? translate("Knocks out all {total} targets", { total }) : translate("Reaches the {hko}", { hko })
    }

    if (total > 1 && covered < total) {
      return translate("Survives {covered} of {total} attackers", { covered, total })
    }

    return total > 1 ? translate("Survives all {total} attackers", { total }) : translate("Survives the {hko}", { hko })
  })

  private readonly successChances = computed(() => this.source.coverage()?.successChances ?? [])

  private readonly takesRisk = computed(() => this.successChances().some(entry => entry.chance < 1))

  private readonly successChanceSuffix = computed(() => {
    const chances = this.successChances()

    if (chances.length !== 1 || !this.takesRisk()) return ""

    return ` ${this.translate()("{chance} of the time", { chance: this.formatChance(chances[0].chance) })}`
  })

  readonly successChancesLabel = computed(() => {
    const chances = this.successChances()

    if (chances.length < 2 || !this.takesRisk()) return ""

    return this.translate()("{chances} of the time", { chances: chances.map(entry => `${this.pokemonName(entry.name)} ${this.formatChance(entry.chance)}`).join(", ") })
  })

  private formatChance(chance: number): string {
    return this.isDamageMode() ? formatSuccessChance(chance) : formatSurvivalChance(chance)
  }

  readonly optimizationCostLabel = computed(() => {
    const optimized = this.source.optimizedEvs()

    if (optimized === null) return ""

    const cost = this.costOf(optimized, this.originalEvs())

    return cost === "" ? this.translate()("No {points} needed", { points: this.spLabel() }) : this.translate()("Costs {cost}", { cost })
  })

  readonly optimizationNotes = computed(() => {
    const optimized = this.source.optimizedEvs()

    if (optimized === null) return []

    const notes: string[] = []
    const nature = this.source.optimizedNature()
    const previousNature = this.originalNature()

    if (nature !== null && nature !== previousNature) {
      notes.push(this.translate()("Nature changed from {from} to {to}", { from: localizedName("natures", previousNature, this.language()), to: localizedName("natures", nature, this.language()) }))
    }

    const kept = this.keepOffensiveSps() ? formatKeptStatsLabel(this.originalEvs(), optimized, this.translate()) : ""

    if (kept !== "") {
      notes.push(this.translate()("Kept your {stats}", { stats: kept }))
    }

    return notes
  })

  readonly combinedCosts = computed(() => {
    const costs = this.source.costs()

    if (costs.length < 2) return []

    return costs.map(cost => {
      const label = this.costOf(cost.sps, cost.originalSps)

      return { pokemonId: cost.pokemonId, name: cost.name, cost: label === "" ? this.translate()("Unchanged") : label }
    })
  })

  readonly hasCombinedCosts = computed(() => this.combinedCosts().length > 0)

  readonly outOfReachLabel = computed(() => {
    const coverage = this.source.coverage()

    if (coverage == null) return ""

    const threshold = Number(this.survivalThreshold())

    if (this.isDamageMode()) {
      if (!this.isBestEffort()) return ""

      if (coverage.covered > 0) {
        return formatPendingTargetLabel(this.source.koChance() ?? 0, threshold, this.pokemonName(coverage.bestTargetName), this.translate())
      }

      return formatOutOfReachLabel(coverage.outOfReach, coverage.total, this.translate())
    }

    if (coverage.covered > 0 && coverage.outOfReach > 0) {
      return formatPendingAttackerLabel(this.source.koChance() ?? coverage.bestTargetKoChance ?? 0, threshold, this.pokemonName(coverage.bestTargetName), this.translate())
    }

    if (!this.isBestEffort()) return ""

    return formatUnprotectedLabel(coverage.outOfReach, coverage.total, this.translate())
  })

  readonly pendingTargetParts = computed(() => {
    const coverage = this.source.coverage()

    if (coverage == null || coverage.covered === 0) return null

    const threshold = Number(this.survivalThreshold())

    if (this.isDamageMode()) {
      return formatPendingTargetParts(this.source.koChance() ?? 0, threshold, this.pokemonName(coverage.bestTargetName), this.translate())
    }

    if (coverage.outOfReach === 0) return null

    return formatPendingAttackerParts(this.source.koChance() ?? coverage.bestTargetKoChance ?? 0, threshold, this.pokemonName(coverage.bestTargetName), this.translate())
  })

  readonly unreachedLabel = computed(() => {
    const coverage = this.source.coverage()

    if (coverage == null || coverage.covered > 0) return ""

    if (this.isDamageMode()) {
      return formatOutOfReachLabel(coverage.outOfReach, coverage.total, this.translate())
    }

    if (!this.isBestEffort()) return ""

    return formatUnprotectedLabel(coverage.outOfReach, coverage.total, this.translate())
  })

  readonly isHpOptimized = computed(() => this.isStatOptimized("hp"))

  readonly isDefOptimized = computed(() => this.isStatOptimized("def"))

  readonly isSpdOptimized = computed(() => this.isStatOptimized("spd"))

  readonly isAtkOptimized = computed(() => this.isDamageMode() && this.isStatOptimized("atk"))

  readonly isSpaOptimized = computed(() => this.isDamageMode() && this.isStatOptimized("spa"))

  constructor(private readonly source: SpOptimizerSource) {}

  selectMode(mode: OptimizeMode) {
    if (this.optimizeMode() === mode) return

    this.optimizeMode.set(mode)
  }

  changeSuccessChance(text: string) {
    this.source.successChance.set(text)
  }

  rememberOriginal(sps: Stats, nature: string) {
    this.originalEvs.set({ ...sps })
    this.originalNature.set(nature)
  }

  defensiveRequest(): DefensiveOptimizationRequest {
    return {
      updateNature: this.updateNature(),
      keepOffensiveSps: this.keepOffensiveSps(),
      survivalThreshold: Number(this.survivalThreshold()) as SurvivalThreshold
    }
  }

  offensiveRequest(): OffensiveOptimizationRequest {
    return {
      koThreshold: Number(this.survivalThreshold()) as KoThreshold,
      keepOtherSps: this.keepOffensiveSps(),
      updateNature: this.updateNature(),
      partnerKeepOtherSps: this.partnerKeepOtherSps(),
      partnerUpdateNature: this.partnerUpdateNature()
    }
  }

  private costOf(optimized: Stats, original: Stats) {
    return formatCostOf(optimized, original, this.spLabel(), this.source.useSpsMode(), this.keepOffensiveSps(), this.translate())
  }

  private pokemonName(name: string | null): string | null {
    return name === null ? null : localizedName("pokemon", name, this.language())
  }

  private isStatOptimized(stat: keyof Stats) {
    const optimized = this.source.optimizedEvs()

    return optimized !== null && optimized[stat] !== 0
  }
}
