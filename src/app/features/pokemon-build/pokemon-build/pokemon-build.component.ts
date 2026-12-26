import { DOCUMENT, LowerCasePipe, NgClass, NgStyle } from "@angular/common"
import { spsToEvs } from "@multicalc/utils"
import { ChangeDetectorRef, Component, computed, DestroyRef, effect, ElementRef, inject, input, model, output, signal, viewChild } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { MatButton } from "@angular/material/button"
import { MatCheckbox } from "@angular/material/checkbox"
import { MatIcon } from "@angular/material/icon"
import { MatTooltip } from "@angular/material/tooltip"
import { InputComponent } from "@shared/input/input.component"
import { CalcStore, CombinedAttacker } from "@store/calc-store"
import { localizedName } from "@data/i18n/localized-names"
import { pokemonInputLabel } from "@store/utils/select-pokemon-label"
import { FieldStore } from "@store/field-store"
import { StageSelectComponent } from "@shared/stage-select/stage-select.component"
import { MenuStore } from "@store/menu-store"
import { MAX_SPS, remainingSps, spToEv } from "@multicalc/utils"
import { AbilityComboBoxComponent } from "@features/pokemon-build/ability-combo-box/ability-combo-box.component"
import { SpSliderComponent } from "@features/pokemon-build/sp-slider/sp-slider.component"
import { MultiHitComboBoxComponent } from "@features/pokemon-build/multi-hit-combo-box/multi-hit-combo-box.component"
import { NatureComboBoxComponent } from "@features/pokemon-build/nature-combo-box/nature-combo-box.component"
import { StatusComboBoxComponent } from "@features/pokemon-build/status-combo-box/status-combo-box.component"
import { ToxicCounterComboBoxComponent } from "@features/pokemon-build/toxic-counter-combo-box/toxic-counter-combo-box.component"
import { AbilitiesTableComponent } from "@features/pokemon-build/tables/abilities-table/abilities-table.component"
import { ItemsTableComponent } from "@features/pokemon-build/tables/items-table/items-table.component"
import { MovesTableComponent } from "@features/pokemon-build/tables/moves-table/moves-table.component"
import { PokemonTableComponent } from "@features/pokemon-build/tables/pokemon-table/pokemon-table.component"
import { TeraComboBoxComponent } from "@features/pokemon-build/tera-combo-box/tera-combo-box.component"
import { TypeComboBoxComponent } from "@features/pokemon-build/type-combo-box/type-combo-box.component"
import { MegaStoneService } from "@features/pokemon-build/utils/mega-stone.service"
import { SpriteService } from "@app/services/sprite.service"
import { getFinalAttack, getFinalSpecialAttack, getFinalDefense, getFinalSpecialDefense, getFinalSpeed } from "@multicalc/stat-calc"
import { Stats } from "@multicalc/types"
import { KoThreshold, OptimizationStatus, SurvivalThreshold, TargetCoverage } from "@multicalc/sp-optimizer"
import { FeatureFlagsStore } from "@store/feature-flags-store"
import { SegmentedControlComponent, SegmentedOption } from "@shared/segmented-control/segmented-control.component"
import { OptimizationCost, SpOptimizer } from "@features/pokemon-build/sp-optimizer/sp-optimizer"
import { alternatingProtectSides } from "@features/pokemon-build/utils/alternating-protect"
import { GUARANTEED_SUCCESS } from "@features/pokemon-build/utils/success-chance"
import { basePowerLabel } from "@features/pokemon-build/utils/base-power-label"
import { DamageCalc } from "@multicalc/damage-calc"
import { SpOptimizerPanelComponent } from "@features/pokemon-build/sp-optimizer/sp-optimizer-panel/sp-optimizer-panel.component"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { LanguageStore } from "@store/language-store"
import { EndureItemButtonComponent } from "@features/buttons/endure-item-button/endure-item-button.component"

@Component({
  selector: "app-pokemon-build",
  templateUrl: "./pokemon-build.component.html",
  styleUrls: ["./pokemon-build.component.scss"],
  imports: [
    StageSelectComponent,
    NgStyle,
    NgClass,
    LowerCasePipe,
    MatButton,
    MatCheckbox,
    MatIcon,
    MatTooltip,
    FormsModule,
    AbilityComboBoxComponent,
    EndureItemButtonComponent,
    SpSliderComponent,
    TeraComboBoxComponent,
    MultiHitComboBoxComponent,
    StatusComboBoxComponent,
    ToxicCounterComboBoxComponent,
    TypeComboBoxComponent,
    NatureComboBoxComponent,
    MovesTableComponent,
    InputComponent,
    AbilitiesTableComponent,
    ItemsTableComponent,
    PokemonTableComponent,
    SegmentedControlComponent,
    SpOptimizerPanelComponent,
    LocalizeNamePipe,
    TranslatePipe
  ]
})
export class PokemonBuildComponent {
  features = inject(FeatureFlagsStore)

  pokemonId = input<string>()
  reverse = input<boolean>(false)
  basePowers = input<(number | undefined)[]>()
  hasFocus = input<boolean>(true)
  optimizationStatus = input<OptimizationStatus | "idle">("idle")
  optimizationKoChance = input<number | null>(null)
  optimizedEvs = input<Stats | null>(null)
  optimizedNature = input<string | null>(null)
  showOptimization = input<boolean>(true)
  optimizationImpossible = input<boolean>(false)
  optimizationCoverage = input<TargetCoverage | null>(null)
  optimizationCosts = input<OptimizationCost[]>([])
  combinedAttackers = input<CombinedAttacker[]>([])
  offerAccuracyStage = input<boolean>(false)

  selected = output()
  optimizeRequested = output<{ updateNature: boolean; keepOffensiveSps: boolean; survivalThreshold: SurvivalThreshold }>()
  offensiveOptimizeRequested = output<{ koThreshold: KoThreshold; keepOtherSps: boolean; updateNature: boolean; partnerKeepOtherSps: boolean; partnerUpdateNature: boolean }>()
  optimizationApplied = output<void>()
  optimizationDiscarded = output<void>()
  optimizerSuccessChance = model(GUARANTEED_SUCCESS)
  pokemonAdded = output<string>()

  store = inject(CalcStore)
  fieldStore = inject(FieldStore)
  menuStore = inject(MenuStore)
  megaStoneService = inject(MegaStoneService)
  spriteService = inject(SpriteService)
  changeDetector = inject(ChangeDetectorRef)

  private document = inject(DOCUMENT)
  private host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement
  private pressedOutsideTable = false

  readonly pointsModeOptions: SegmentedOption<boolean>[] = [
    { value: true, label: "SP", dataCy: "points-mode-sp" },
    { value: false, label: "EV", dataCy: "points-mode-ev" }
  ]

  activeMoveIndex = signal<number | null>(null)

  firstMoveFromList = signal<string>("")
  firstAbilityFromList = signal<string>("")
  firstItemFromList = signal<string>("")
  firstPokemonFromList = signal<string>("")

  activeTable = signal<string>("evs")

  showPokemonTable = computed(() => this.activeTable() == "pokemon")
  showItemsTable = computed(() => !this.isAddMode() && this.activeTable() == "items")
  showAbilitiesTable = computed(() => !this.isAddMode() && this.activeTable() == "abilities")
  showMovesTable = computed(() => !this.isAddMode() && this.activeTable() == "moves")
  showEvsTable = computed(() => !this.isAddMode() && this.activeTable() == "evs")

  pokemonTabIndex = computed(() => (this.reverse() ? 14 : 1))
  itemTabIndex = computed(() => (this.reverse() ? 13 : 2))
  abilityTabIndex = computed(() => (this.reverse() ? 12 : 3))

  tabIndexMove1 = computed(() => (this.reverse() ? 8 : 4))
  tabIndexMove2 = computed(() => (this.reverse() ? 9 : 5))
  tabIndexMove3 = computed(() => (this.reverse() ? 10 : 6))
  tabIndexMove4 = computed(() => (this.reverse() ? 11 : 7))

  pokemonDataFilter = signal<string>("")
  itemDataFilter = signal<string>("")
  abilityDataFilter = signal<string>("")
  moveDataFilter = signal<string>("")

  pokemonHasFocus = signal(false)
  itemHasFocus = signal(false)
  abilityHasFocus = signal(false)
  move1HasFocus = signal(false)
  move2HasFocus = signal(false)
  move3HasFocus = signal(false)
  move4HasFocus = signal(false)
  statusHaveFocus = signal(false)
  toxicCounterHaveFocus = signal(false)
  multiHitHasFocus = signal(false)
  teraHasFocus = signal(false)
  moveWasTyped = signal(false)

  shouldAnimate = signal(false)

  modifiedAtk = signal<number>(0)
  modifiedDef = signal<number>(0)
  modifiedSpa = signal<number>(0)
  modifiedSpd = signal<number>(0)
  modifiedSpe = signal<number>(0)

  someMoveHasFocus = computed(() => {
    return this.move1HasFocus() || this.move2HasFocus() || this.move3HasFocus() || this.move4HasFocus()
  })

  tableWasActive = computed(() => {
    return this.hasFocus() && (this.someMoveHasFocus() || this.pokemonHasFocus() || this.itemHasFocus() || this.abilityHasFocus())
  })

  editingId = computed(() => this.pokemonId()!)
  private resolvedPokemon = computed(() => {
    const id = this.pokemonId()

    return id != undefined ? this.store.findNullablePokemonById(id) : undefined
  })
  pokemon = computed(() => this.resolvedPokemon()!)
  showAccuracyStage = computed(() => this.offerAccuracyStage() && this.pokemon().moveSet.moves.some(move => move.raisesUserAccuracy()))

  private damageCalc = new DamageCalc()

  basePowerLabels = computed(() => {
    const basePowers = this.basePowers()
    const pokemon = this.pokemon()
    const field = this.fieldStore.field()

    return pokemon.moveSet.moves.map((move, index) => basePowerLabel(basePowers ? basePowers[index] : this.damageCalc.basePower(pokemon, move, field)))
  })
  homeSpritePath = computed(() => this.spriteService.homePath(this.pokemon().name))
  isAddMode = computed(() => this.resolvedPokemon() == undefined)
  selectPokemonLabel = computed(() => pokemonInputLabel("", true, this.languageStore.language()))
  isTeamMember = computed(() => this.store.team().teamMembers.some(member => member.pokemon.id === this.editingId()))
  hasDuplicateItem = computed(() => this.isTeamMember() && this.store.duplicateItemPokemonIds().has(this.editingId()))

  showEvsSpsToggle = signal(true)
  MAX_EVS = 66
  remainingLabel = computed(() => "Remaining")
  remainingPoints = computed(() => {
    const remaining = remainingSps(this.pokemon().sps)

    if (this.store.useSpsMode()) {
      return remaining
    } else {
      return spToEv(remaining)
    }
  })

  maxPoints = computed(() => (this.store.useSpsMode() ? MAX_SPS : spToEv(MAX_SPS)))

  noPointsLeft = computed(() => remainingSps(this.pokemon().sps) === 0)

  canOptimizeBulk = computed(() => {
    if (this.menuStore.oneVsOneActivated()) return true

    return this.menuStore.manyVsOneActivated() && this.isTeamMember()
  })

  canOptimizeDamage = computed(() => {
    if (this.menuStore.oneVsOneActivated()) return true

    return this.menuStore.oneVsManyActivated() && this.isTeamMember()
  })

  isOptimizationSupported = computed(() => this.canOptimizeBulk() || this.canOptimizeDamage())

  private languageStore = inject(LanguageStore)

  readonly optimizer = new SpOptimizer({
    status: () => this.optimizationStatus(),
    koChance: () => this.optimizationKoChance(),
    optimizedEvs: () => this.optimizedEvs(),
    optimizedNature: () => this.optimizedNature(),
    coverage: () => this.optimizationCoverage(),
    costs: () => this.optimizationCosts(),
    useSpsMode: () => this.store.useSpsMode(),
    isSupported: () => this.isOptimizationSupported(),
    canOptimizeBulk: () => this.canOptimizeBulk(),
    canOptimizeDamage: () => this.canOptimizeDamage(),
    alternatingProtect: () => alternatingProtectSides(this.fieldStore.field(), this.menuStore.oneVsOneActivated(), this.reverse()),
    successChance: this.optimizerSuccessChance,
    language: () => this.languageStore.language()
  })

  modifiedHp = computed(() => this.pokemon().modifiedHp)

  hasModifiedStat = computed(() => {
    return (
      this.modifiedHp() != this.pokemon().hp ||
      this.modifiedAtk() != this.pokemon().atk ||
      this.modifiedDef() != this.pokemon().def ||
      this.modifiedSpa() != this.pokemon().spa ||
      this.modifiedSpd() != this.pokemon().spd ||
      this.modifiedSpe() != this.pokemon().spe
    )
  })

  pokemonTable = viewChild(PokemonTableComponent)
  pokemonInput = viewChild<InputComponent>("pokemonInput")
  itemInput = viewChild<InputComponent>("itemInput")
  abilityInput = viewChild<InputComponent>("abilityInput")

  moveWasSelected = false
  withoutItem = "(none)"

  constructor() {
    queueMicrotask(() => {
      this.shouldAnimate.set(true)
    })

    this.closeTableOnOutsideClick()

    effect(() => {
      if (!this.showMovesTable() && !this.showAbilitiesTable() && !this.showItemsTable() && !this.showPokemonTable()) {
        this.activeTable.set("evs")
      }

      if (!this.hasFocus()) {
        this.showDefaultView()
      }
    })

    effect(() => {
      const id = this.pokemonId()
      const activatedPokemon = id != undefined ? this.store.findNullablePokemonById(id) : undefined

      if (this.fieldStore.field() && activatedPokemon != undefined) {
        this.modifiedAtk.set(getFinalAttack(activatedPokemon, activatedPokemon.move, this.fieldStore.field()))
        this.modifiedDef.set(getFinalDefense(activatedPokemon, this.fieldStore.field(), this.reverse()))
        this.modifiedSpa.set(getFinalSpecialAttack(activatedPokemon, activatedPokemon.move, this.fieldStore.field()))
        this.modifiedSpd.set(getFinalSpecialDefense(activatedPokemon, this.fieldStore.field(), !this.reverse()))
        this.modifiedSpe.set(getFinalSpeed(activatedPokemon, this.fieldStore.field(), !this.reverse()))
      }
    })
  }

  private closeTableOnOutsideClick() {
    const onPress = (event: Event) => {
      this.pressedOutsideTable = this.activeTable() !== "evs" && !this.isInsideSelect(event.target as Element)
    }

    const onClick = () => {
      if (!this.pressedOutsideTable) return

      this.pressedOutsideTable = false
      this.showDefaultView()
    }

    this.document.addEventListener("mousedown", onPress, true)
    this.document.addEventListener("click", onClick, true)

    inject(DestroyRef).onDestroy(() => {
      this.document.removeEventListener("mousedown", onPress, true)
      this.document.removeEventListener("click", onClick, true)
    })
  }

  private isInsideSelect(target: Element): boolean {
    return this.host.contains(target) && target.closest("app-input, .build-body") !== null
  }

  focusPokemonSelector() {
    this.pokemonHasFocus.set(true)
    this.pokemonInput()?.focus()
  }

  scrollToPokemonSelector() {
    this.pokemonInput()?.scrollTo()
  }

  setSpsMode(useSps: boolean) {
    if (this.store.useSpsMode() === useSps) return

    this.store.toggleSpsMode()
  }

  showDefaultView() {
    this.removeFocusFromAllFields()
    this.activeTable.set("evs")
  }

  moveSelectorDisabled(index: number): boolean {
    return this.pokemon().activeMoveIndex !== index
  }

  activateMove(position: number) {
    this.activeMoveIndex.set(null)
    this.store.activateMoveByPosition(this.editingId(), position)
    this.showDefaultView()
  }

  moveSelectorOnClick(position: number) {
    this.setMoveSelectorFocus(position - 1)
    this.store.activateMoveByPosition(this.editingId(), position)
    this.activeMoveIndex.set(position - 1)
    this.selected.emit()
  }

  selectMoveOnly(position: number) {
    this.store.activateMoveByPosition(this.editingId(), position)
    this.activeMoveIndex.set(position - 1)
  }

  onMoveValueChange(value: string) {
    this.moveWasTyped.set(true)
    this.moveDataFilter.set(value)
  }

  moveSelected(move: string) {
    this.moveWasSelected = true
    this.setMoveSelectorFocus(this.activeMoveIndex()!)
    this.store.updateMove(this.editingId(), move, this.activeMoveIndex()!)
    this.store.activateMove(this.editingId(), this.activeMoveIndex()!)
    this.moveDataFilter.set("")
    this.activeTable.set("evs")
  }

  moveSelectorLostFocus(position: number) {
    const filter = this.moveDataFilter()
    const firstMove = this.firstMoveFromList()

    if (!this.moveWasSelected && this.moveWasTyped()) {
      if (filter === "") {
        this.store.updateMove(this.editingId(), "", position - 1)
      } else {
        this.store.updateMove(this.editingId(), firstMove, position - 1)

        if (this.activeMoveIndex() === position - 1) {
          this.store.activateMove(this.editingId(), position - 1)
        }
      }
    }

    this.moveDataFilter.set("")
    this.moveWasSelected = false
    this.moveWasTyped.set(false)
  }

  private setMoveSelectorFocus(moveIndex: number) {
    this.removeFocusFromAllFields()
    this.activeTable.set("moves")

    switch (moveIndex) {
      case 0:
        this.move1HasFocus.set(true)
        break
      case 1:
        this.move2HasFocus.set(true)
        break
      case 2:
        this.move3HasFocus.set(true)
        break
      default:
        this.move4HasFocus.set(true)
        break
    }
  }

  abilitySelected(ability: string) {
    this.abilityDataFilter.set("")
    this.store.ability(this.editingId(), ability)
    this.showDefaultView()
    this.abilityInput()?.blur()
  }

  abilitySelectorOnClick() {
    this.removeFocusFromAllFields()
    this.abilityHasFocus.set(true)
    this.activeTable.set("abilities")
    this.selected.emit()
  }

  abilitySelectorLostFocus() {
    if (this.abilityDataFilter() != "") {
      this.store.ability(this.editingId(), this.firstAbilityFromList())
      this.abilityDataFilter.set("")
    }
  }

  itemSelected(item: string) {
    this.itemDataFilter.set("")

    if (!this.isItemDisabled()) {
      this.store.item(this.editingId(), item)
    }

    this.showDefaultView()
    this.itemInput()?.blur()
  }

  itemSelectorOnClick() {
    this.removeFocusFromAllFields()
    this.itemHasFocus.set(true)
    this.activeTable.set("items")
    this.selected.emit()
  }

  itemSelectorLostFocus() {
    if (this.itemDataFilter() != "") {
      this.store.item(this.editingId(), this.firstItemFromList())
      this.itemDataFilter.set("")
    }
  }

  pokemonSelected(pokemon: string) {
    this.pokemonDataFilter.set("")

    if (this.isAddMode()) {
      this.pokemonAdded.emit(pokemon)
    } else {
      this.store.loadPokemonInfo(this.editingId(), pokemon)
    }

    this.showDefaultView()
    this.pokemonInput()?.blur()
  }

  pokemonSelectorOnClick() {
    this.removeFocusFromAllFields()
    this.pokemonHasFocus.set(true)
    this.activeTable.set("pokemon")
    this.selected.emit()
  }

  pokemonSelectorLostFocus() {
    if (this.pokemonDataFilter() != "" && this.firstPokemonFromList() != "") {
      this.store.loadPokemonInfo(this.editingId(), this.firstPokemonFromList())
    }

    this.restorePokemonInput()
  }

  clearPokemonSearch() {
    this.pokemonInput()?.value.set("")
    this.pokemonDataFilter.set("")
  }

  private restorePokemonInput() {
    const label = this.isAddMode() ? this.selectPokemonLabel() : localizedName("pokemon", this.pokemon().name, this.languageStore.language())

    this.pokemonInput()?.value.set(label)
    this.pokemonDataFilter.set("")
  }

  pokemonSelectorTabPressed(event: Event) {
    if (this.pokemonDataFilter() == "") return

    const table = this.pokemonTable()

    if (!table?.selectActiveEntry() && !table?.applyMarkedSuggestion(event)) {
      if (this.isAddMode()) return

      this.pokemonSelectorLostFocus()
    }

    this.changeDetector.detectChanges()
  }

  newPokemonSelectorLostFocus() {
    if (this.pokemonDataFilter() == "" || this.firstPokemonFromList() == "") {
      this.restorePokemonInput()
    } else {
      if (this.isAddMode()) {
        this.pokemonAdded.emit(this.firstPokemonFromList())
      } else {
        this.store.loadPokemonInfo(this.editingId(), this.firstPokemonFromList())
      }

      this.pokemonDataFilter.set("")
      this.showDefaultView()
      this.pokemonInput()?.blur()
    }
  }

  private removeFocusFromAllFields() {
    this.pokemonHasFocus.set(false)
    this.itemHasFocus.set(false)
    this.abilityHasFocus.set(false)
    this.move1HasFocus.set(false)
    this.move2HasFocus.set(false)
    this.move3HasFocus.set(false)
    this.move4HasFocus.set(false)
    this.statusHaveFocus.set(false)
    this.toxicCounterHaveFocus.set(false)
    this.multiHitHasFocus.set(false)
    this.teraHasFocus.set(false)
  }

  statusOnClick() {
    this.removeFocusFromAllFields()
    this.showDefaultView()
    this.selected.emit()
  }

  toxicCounterOnClick() {
    this.removeFocusFromAllFields()
    this.showDefaultView()
    this.selected.emit()
  }

  multiHitOnClick() {
    this.multiHitHasFocus.set(true)
    this.showDefaultView()
    this.selected.emit()
  }

  teraOnClick() {
    this.teraHasFocus.set(true)
    this.showDefaultView()
    this.selected.emit()
  }

  isItemDisabled() {
    return this.pokemon().hasFixedItem || this.pokemon().name.includes("-Mega")
  }

  hasMegaForm() {
    return this.megaStoneService.hasMegaForm(this.pokemon().name, this.pokemon().item)
  }

  toggleMega() {
    this.megaStoneService.toggleMega(this.editingId(), this.pokemon().name, this.pokemon().item)
  }

  isMegaStone() {
    return this.megaStoneService.isMegaStone(this.pokemon().item)
  }

  isMegaStoneCompatible() {
    return this.megaStoneService.isMegaStoneCompatible(this.pokemon().name, this.pokemon().item)
  }

  getMegaStoneSprite() {
    return this.megaStoneService.getMegaStoneSprite(this.pokemon().item)
  }

  isTeraDisabled() {
    return this.pokemon().name.startsWith("Ogerpon")
  }

  gridTemplateColumns(): any {
    return { "grid-template-columns": this.hasModifiedStat() ? "64px 64px 67px 64px 1fr 64px 30px" : "64px 64px 67px 64px 1fr 64px" }
  }

  totalsGridColumns(): any {
    return { "grid-template-columns": "64px 64px 67px 64px auto auto 1fr" }
  }

  clearSps() {
    this.store.evs(this.editingId(), { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 })
  }

  optimizeSps() {
    const pokemon = this.store.findPokemonById(this.editingId())
    this.optimizer.rememberOriginal(pokemon.sps, pokemon.nature)

    if (this.optimizer.isDamageMode()) {
      this.offensiveOptimizeRequested.emit(this.optimizer.offensiveRequest())

      return
    }

    this.optimizeRequested.emit(this.optimizer.defensiveRequest())
  }

  applyOptimization() {
    const optimized = this.optimizedEvs()

    if (optimized) {
      this.store.evs(this.editingId(), spsToEvs(optimized))
    }

    this.optimizationApplied.emit()
  }

  discardOptimization() {
    const original = this.optimizer.originalEvs()
    this.store.evs(this.editingId(), spsToEvs(original))

    const originalNature = this.optimizer.originalNature()
    this.store.nature(this.editingId(), originalNature)

    this.optimizationDiscarded.emit()
  }
}
