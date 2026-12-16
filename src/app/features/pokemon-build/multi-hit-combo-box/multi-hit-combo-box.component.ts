import { NgClass } from "@angular/common"
import { Component, computed, inject, input, output } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { MatButtonToggle, MatButtonToggleGroup } from "@angular/material/button-toggle"
import { MatCheckbox, MatCheckboxChange } from "@angular/material/checkbox"
import { InputAutocompleteComponent } from "@shared/input-autocomplete/input-autocomplete.component"
import { CalcStore } from "@store/calc-store"
import { FieldStore } from "@store/field-store"
import { DamageCalc } from "@multicalc/damage-calc"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-multi-hit-combo-box",
  imports: [FormsModule, NgClass, MatCheckbox, MatButtonToggle, MatButtonToggleGroup, InputAutocompleteComponent, LocalizeNamePipe, TranslatePipe],
  templateUrl: "./multi-hit-combo-box.component.html",
  styleUrl: "./multi-hit-combo-box.component.scss"
})
export class MultiHitComboBoxComponent {
  pokemonId = input.required<string>()
  leftLabel = input(false)
  haveFocus = input(false)
  showHits = input(true)

  selected = output()

  store = inject(CalcStore)
  fieldStore = inject(FieldStore)

  private damageCalc = new DamageCalc()

  pokemon = computed(() => this.store.findPokemonById(this.pokemonId()))

  targetDamagedByAlly = computed(() => {
    if (this.pokemon().activeMoveName !== "Assurance") return false

    const ally = this.store.findCombinedAllyById(this.pokemonId())

    if (!ally) return false

    const field = this.fieldStore.field()

    return this.assuranceTargets().some(target => this.damageCalc.assuranceIsDoubledByAlly(this.pokemon(), ally, target, field))
  })

  showTargetAlreadyMoved = computed(() => this.pokemon().moveSet.activeMove.dependsOnTargetAlreadyMoved() || this.pokemon().ability.name === "Analytic")

  analyticBlockedByAlly = computed(() => {
    if (this.pokemon().moveSet.activeMove.dependsOnTargetAlreadyMoved()) return false

    const ally = this.store.findCombinedAllyById(this.pokemonId())

    if (!ally) return false

    return this.damageCalc.analyticBlockedByAlly(this.pokemon(), ally, this.fieldStore.field())
  })

  roundDoubledByAlly = computed(() => {
    const ally = this.store.findCombinedAllyById(this.pokemonId())

    if (!ally) return false

    return this.damageCalc.roundDoubledByAlly(this.pokemon(), ally, this.fieldStore.field())
  })

  pledgeOptions = computed(() => ["", ...this.pokemon().moveSet.activeMove.pledgePartners()])

  pledgeCombinedByAlly = computed(() => {
    const ally = this.store.findCombinedAllyById(this.pokemonId())

    if (!ally || !this.pokemon().move.combinesPledgeWith(ally.move)) return undefined

    return this.damageCalc.pledgeCombinedByAlly(this.pokemon(), ally, this.fieldStore.field())
  })

  selectedAllyPledge = computed(() => this.pledgeCombinedByAlly() ?? this.pokemon().moveSet.activeMove.allyPledge)

  private assuranceTargets = computed(() => {
    const targets = this.store.displayedTargets().map(target => target.pokemon)

    if (targets.length > 0) return targets

    const activePokemon = this.store.team().activePokemon()

    return activePokemon ? [activePokemon] : []
  })

  alliesFainted = ["0", "1", "2", "3"]

  timesUsedOptions = ["1", "2", "3", "4", "5"]

  useInARowOptions = ["1", "2", "3", "4", "5", "6"]

  showUseInARow = computed(() => this.pokemon().hasItem("Metronome") && this.pokemon().moveSet.activeMove.category !== "Status")

  alliesFaintedChanged(event: string) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.alliesFainted(this.pokemonId(), event, activeMovePosition)
  }

  alliesFaintedSelected(value: string) {
    this.alliesFaintedChanged(value)
    this.selected.emit()
  }

  timesUsedSelected(value: string) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.timesUsed(this.pokemonId(), value, activeMovePosition)
    this.selected.emit()
  }

  useInARowSelected(value: string) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.useInARow(this.pokemonId(), value, activeMovePosition)
    this.selected.emit()
  }

  hitsChanged(event: string) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.hits(this.pokemonId(), event, activeMovePosition)
  }

  hitsTakenChanged(event: string) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.hitsTaken(this.pokemonId(), event, activeMovePosition)
  }

  lastMoveFailedChanged(event: MatCheckboxChange) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.lastMoveFailed(this.pokemonId(), event.checked, activeMovePosition)
  }

  typeAddingMoveChanged(move: string, event: MatCheckboxChange) {
    this.store.typeAddingMove(this.pokemonId(), event.checked ? move : undefined)
  }

  roundUsedBeforeChanged(event: MatCheckboxChange) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.roundUsedBefore(this.pokemonId(), event.checked, activeMovePosition)
  }

  targetDamagedChanged(event: MatCheckboxChange) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.targetDamaged(this.pokemonId(), event.checked, activeMovePosition)
  }

  allyPledgeSelected(allyPledge: string) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.allyPledge(this.pokemonId(), allyPledge, activeMovePosition)
    this.selected.emit()
  }

  pledgeLabel(pledge: string): string {
    return pledge ? pledge.replace(" Pledge", "") : "None"
  }

  damagedByTargetChanged(event: MatCheckboxChange) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.damagedByTarget(this.pokemonId(), event.checked, activeMovePosition)
  }

  targetAlreadyMovedChanged(event: MatCheckboxChange) {
    const activeMovePosition = this.pokemon().moveSet.activeMovePosition
    this.store.targetAlreadyMoved(this.pokemonId(), event.checked, activeMovePosition)
  }
}
