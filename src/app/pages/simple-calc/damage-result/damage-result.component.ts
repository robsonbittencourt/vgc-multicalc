import { LowerCasePipe, NgClass, NgStyle } from "@angular/common"
import { Component, inject, computed, input, model, output } from "@angular/core"
import { MatChipListbox, MatChipOption } from "@angular/material/chips"
import { CopyButtonComponent } from "@shared/copy-button/copy-button.component"
import { WidgetComponent } from "@shared/widget/widget.component"
import { RollConfigComponent } from "@features/roll-config/roll-config.component"
import { DamageResult, RollLevelConfig } from "@multicalc/damage-calc"
import { Pokemon } from "@multicalc/model"
import { HpBadgeComponent } from "@pages/simple-calc/pokemon-hp-badge/hp-badge/hp-badge.component"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { LanguageStore } from "@store/language-store"

@Component({
  selector: "app-damage-result",
  templateUrl: "./damage-result.component.html",
  styleUrls: ["./damage-result.component.scss"],
  imports: [NgStyle, NgClass, LowerCasePipe, MatChipListbox, MatChipOption, WidgetComponent, HpBadgeComponent, CopyButtonComponent, RollConfigComponent, LocalizeNamePipe, TranslatePipe]
})
export class DamageResultComponent {
  readonly language = inject(LanguageStore).language

  pokemon = input.required<Pokemon>()
  damageResults = input.required<DamageResult[]>()
  opponentDamageResult = input.required<DamageResult>()
  opponentRollLevel = input.required<RollLevelConfig>()
  reverse = input(false)
  rollLevel = model(RollLevelConfig.high())
  rollLocked = input(false)

  moveSetChange = output<number>()

  activeMoveIndex = computed(() => this.pokemon().activeMoveIndex)

  activeDamageResult = computed(() => {
    return this.damageResults()[this.activeMoveIndex()] || this.damageResults()[0]
  })

  rolls = computed(() => {
    return this.activeDamageResult().attackerRolls
  })

  rollsLabel = computed(() => (+this.pokemon().moveSet.activeMove.timesUsed > 1 ? "( {count} uses )" : "( {count} hits )"))

  rollsCount = computed(() => {
    const timesUsed = +this.pokemon().moveSet.activeMove.timesUsed

    return timesUsed > 1 ? timesUsed : this.rolls().length
  })

  rollIndexActive = computed(() => {
    if (this.rollLevel().high) return RollLevelConfig.HIGH_ROLL_INDEX
    if (this.rollLevel().medium) return RollLevelConfig.MEDIUM_ROLL_INDEX

    return RollLevelConfig.LOW_ROLL_INDEX
  })

  damageInflicted = computed(() => this.activeDamageResult().damageByRollConfig(this.rollLevel()))
  damageTaken = computed(() => this.opponentDamageResult().damageByRollConfig(this.opponentRollLevel()))

  moveSelected(index: number) {
    if (index !== this.activeMoveIndex()) {
      this.moveSetChange.emit(index)
    }
  }

  rollLevelChanged(rollLevel: RollLevelConfig) {
    this.rollLevel.set(rollLevel)
  }
}
