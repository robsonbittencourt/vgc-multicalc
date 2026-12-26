import { Component, computed, HostListener, inject, input, output, signal, viewChild } from "@angular/core"
import { CalcStore } from "@store/calc-store"
import { CustomSet } from "@store/custom-set"
import { FilterableTableComponent } from "@features/pokemon-build/tables/filterable-table/filterable-table.component"
import { ColumnConfig, TableData } from "@features/pokemon-build/tables/filterable-table/filtered-table-types"
import { PokemonSpriteComponent } from "@features/pokemon-sprite/pokemon-sprite.component"
import { PokemonDetail, pokemonTableData } from "@features/pokemon-build/tables/pokemon-table/pokemon-table-data"
import { hasExactName, matchesSearchFilters, PokemonSearchFilter, searchFilterLabel, searchOptions, searchSuggestions } from "@features/pokemon-build/tables/pokemon-table/pokemon-search"
import { PokemonTypes, Stats } from "@multicalc/types"
import { evToSp } from "@multicalc/utils"
import { MetaService } from "@app/services/meta.service"
import { FeatureFlagsStore } from "@store/feature-flags-store"
import { LanguageStore } from "@store/language-store"
import { pokemonDisplayName } from "@data/i18n/localized-names"
import { ActionSheetComponent } from "@shared/action-sheet/action-sheet.component"
import { ActionSheetItemComponent } from "@shared/action-sheet/action-sheet-item.component"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { uiText } from "@app/i18n/ui-text"

const SUGGESTION_LIMITS = { total: 8, perKind: 8 }

@Component({
  selector: "app-pokemon-table",
  imports: [FilterableTableComponent, PokemonSpriteComponent, ActionSheetComponent, ActionSheetItemComponent, LocalizeNamePipe, TranslatePipe],
  templateUrl: "./pokemon-table.component.html",
  styleUrl: "./pokemon-table.component.scss"
})
export class PokemonTableComponent {
  private featureFlags = inject(FeatureFlagsStore)
  private languageStore = inject(LanguageStore)
  private metaService = inject(MetaService)

  pokemonId = input<string>()
  dataFilter = input.required<string>()
  haveFocus = input.required<boolean>()
  isMobile = input<boolean>(false)
  fillHeight = input<boolean>(false)

  pokemonSelected = output<string>()
  firstPokemonFromList = output<string>()
  escapeWasPressed = output()
  customSetSelected = output<CustomSet>()
  customSetEditRequested = output<CustomSet>()
  searchFilterAdded = output()

  store = inject(CalcStore)

  pokemon = computed(() => this.store.findNullablePokemonById(this.pokemonId() ?? ""))

  searchFilters = signal<PokemonSearchFilter[]>([])

  private table = viewChild<FilterableTableComponent<PokemonDetail>>(FilterableTableComponent)

  private firstPokemon = signal("")

  private activeEntry = computed(() => this.table()?.activeEntry())

  searchFilterLabels = computed(() => this.searchFilters().map(filter => `${uiText(filter.kind, this.languageStore.language())}: ${searchFilterLabel(filter, this.languageStore.language())}`))

  private roster = computed(() => pokemonTableData(this.featureFlags.allowAllPokes(), this.languageStore.language(), this.metaService.meta().usage).flatMap(group => group.data.map(pokemon => pokemon.name)))

  private searchOptions = computed(() => searchOptions(this.roster(), this.languageStore.language()))

  private presentOptions = computed(() => {
    const names = this.roster().filter(name => matchesSearchFilters(name, this.searchFilters()))

    return new Set(searchOptions(names, this.languageStore.language()).map(option => option.kind + option.value))
  })

  suggestions = computed(() => {
    if (this.dataFilter() === "") return []

    const options = this.searchOptions().filter(option => !this.searchFilters().some(filter => filter.kind === option.kind && filter.value === option.value))

    return searchSuggestions(options, this.dataFilter(), option => this.presentOptions().has(option.kind + option.value), SUGGESTION_LIMITS)
  })

  private exactSuggestion = computed(() => {
    const [suggestion] = this.suggestions()

    if (!suggestion || !hasExactName([suggestion.label, suggestion.value], this.dataFilter())) return undefined

    const isPokemonName = this.pokemonData().some(group => group.data.some(pokemon => hasExactName([pokemon.label, pokemon.name], this.dataFilter())))

    return isPokemonName ? undefined : suggestion
  })

  markedSuggestion = computed(() => {
    if (this.activeEntry()) return undefined

    return this.exactSuggestion() ?? (this.firstPokemon() === "" ? this.suggestions()[0] : undefined)
  })

  customSetActionId = signal<string | null>(null)

  customSetActionSet = computed(() => this.store.customSetsState().find(s => s.id === this.customSetActionId()))

  customSetActionTitle = computed(() => {
    const set = this.customSetActionSet()

    return set ? `${pokemonDisplayName(set.basePokemonName, this.languageStore.language())} - ${set.setName}` : undefined
  })

  private longPressTimeout: any
  private longPressTriggered = false
  private touchStartX = 0
  private touchStartY = 0

  @HostListener("window:keydown.enter", ["$event"])
  onEnter(event: Event) {
    if (!this.haveFocus() || this.dataFilter() === "" || (event as KeyboardEvent).isComposing || this.activeEntry()) return

    if (this.applyMarkedSuggestion(event) || this.firstPokemon() === "") return

    event.preventDefault()
    this.pokemonSelected.emit(this.firstPokemon())
  }

  applyMarkedSuggestion(event: Event): boolean {
    const suggestion = this.markedSuggestion()

    if (!suggestion) return false

    event.preventDefault()
    this.addSearchFilter(suggestion)

    return true
  }

  selectActiveEntry(): boolean {
    const entry = this.activeEntry()

    if (!entry) return false

    this.table()?.selectEntry(entry)

    return true
  }

  addSearchFilter({ kind, value }: PokemonSearchFilter) {
    this.searchFilters.update(filters => [...filters, { kind, value }])
    this.searchFilterAdded.emit()
  }

  removeSearchFilter(index: number) {
    this.searchFilters.update(filters => filters.filter((_, position) => position !== index))
  }

  onFirstPokemonChanged(name: string) {
    this.firstPokemon.set(name)
    this.firstPokemonFromList.emit(this.exactSuggestion() ? "" : name)
  }

  onCustomSetTouchStart(event: TouchEvent, setId: string) {
    event.stopPropagation()

    this.longPressTriggered = false
    this.touchStartX = event.touches[0].clientX
    this.touchStartY = event.touches[0].clientY

    this.longPressTimeout = setTimeout(() => {
      this.longPressTriggered = true
      this.customSetActionId.set(setId)
    }, 500)
  }

  onCustomSetTouchMove(event: TouchEvent) {
    const dx = Math.abs(event.touches[0].clientX - this.touchStartX)
    const dy = Math.abs(event.touches[0].clientY - this.touchStartY)

    if (dx > 8 || dy > 8) {
      clearTimeout(this.longPressTimeout)
    }
  }

  onCustomSetTouchEnd(event: TouchEvent) {
    clearTimeout(this.longPressTimeout)

    if (this.longPressTriggered) {
      event.preventDefault()
    }
  }

  closeCustomSetActionMenu() {
    this.customSetActionId.set(null)
  }

  deleteFromCustomSetMenu() {
    const id = this.customSetActionId()

    if (id) {
      this.store.removeCustomSet(id)
    }

    this.closeCustomSetActionMenu()
  }

  duplicateFromCustomSetMenu() {
    const id = this.customSetActionId()

    if (id) {
      this.store.duplicateCustomSet(id)
    }

    this.closeCustomSetActionMenu()
  }

  editFromCustomSetMenu() {
    const id = this.customSetActionId()

    if (id) {
      const set = this.store.customSetsState().find(s => s.id === id)

      if (set) {
        this.customSetEditRequested.emit(set)
      }
    }

    this.closeCustomSetActionMenu()
  }

  selectCustomSet(set: CustomSet) {
    const pokemonId = this.pokemonId()

    if (pokemonId) {
      this.store.selectCustomSet(pokemonId, set.id)
    }

    this.customSetSelected.emit(set)
  }

  setStats(set: CustomSet): string {
    const labels: Record<keyof Stats, string> = { hp: "HP", atk: "Atk", def: "Def", spa: "SpA", spd: "SpD", spe: "Spe" }
    const stats: (keyof Stats)[] = ["hp", "atk", "def", "spa", "spd", "spe"]
    const useSps = this.store.useSpsMode()
    const language = this.languageStore.language()

    return stats
      .map(stat => ({ stat, value: useSps ? evToSp(set.state.evs[stat] ?? 0) : (set.state.evs[stat] ?? 0) }))
      .filter(({ value }) => value > 0)
      .map(({ stat, value }) => `${value} ${uiText(labels[stat], language)}`)
      .join(" / ")
  }

  actualPokemon = computed(() => {
    const pokemon = this.pokemon()

    if (this.hasActiveSetForSlot() || pokemon == undefined) {
      return []
    }

    return [pokemon.name]
  })

  initialEntryId = computed(() => {
    if (this.hasActiveSetForSlot()) {
      return this.store.activeSetId()!
    }

    return this.pokemon()?.name ?? ""
  })

  private hasActiveSetForSlot(): boolean {
    return this.isMobile() && !!this.store.activeSetId() && this.store.activeSetPokemonId() === this.pokemonId()
  }

  pokemonData = computed(() => this.buildGroupedPokemonData() as TableData<PokemonDetail>[])

  pokemonColumns: ColumnConfig<PokemonDetail>[] = [
    new ColumnConfig<PokemonDetail>({
      field: "name",
      isPokemonImageColumn: true,
      displayFn: (item: PokemonDetail) => item.name,
      alignLeft: true,
      width: "tinysmall",
      freezeOnMobile: true
    }),
    new ColumnConfig<PokemonDetail>({ field: "name", header: "Name", sortable: true, alignLeft: true, width: "medium", displayFn: (item: PokemonDetail) => item.label }),
    new ColumnConfig<PokemonDetail>({
      field: "types",
      header: "Types",
      description: "Pokémon type",
      filterable: true,
      isPokemonType: true,
      filterValues: [...PokemonTypes],
      maxFilters: 2,
      width: "medium"
    }),
    new ColumnConfig<PokemonDetail>({ field: "abilities", header: "Abilities", width: "auto" }),
    new ColumnConfig<PokemonDetail>({ field: "hp", header: "HP", showHeaderInCell: true, sortable: true, width: "verysmall" }),
    new ColumnConfig<PokemonDetail>({ field: "atk", header: "Atk", showHeaderInCell: true, sortable: true, width: "verysmall" }),
    new ColumnConfig<PokemonDetail>({ field: "def", header: "Def", showHeaderInCell: true, sortable: true, width: "verysmall" }),
    new ColumnConfig<PokemonDetail>({ field: "spa", header: "SpA", showHeaderInCell: true, sortable: true, width: "semicompact" }),
    new ColumnConfig<PokemonDetail>({ field: "spd", header: "SpD", showHeaderInCell: true, sortable: true, width: "semicompact" }),
    new ColumnConfig<PokemonDetail>({ field: "spe", header: "Spe", showHeaderInCell: true, sortable: true, width: "verysmall" }),
    new ColumnConfig<PokemonDetail>({ field: "bst", header: "BST", showHeaderInCell: true, sortable: true, width: "compact" })
  ]

  buildGroupedPokemonData(): TableData<PokemonDetail & { subRows?: CustomSet[] }>[] {
    const customSetsByPokemon = this.isMobile() ? this.store.customSetsByPokemon() : undefined

    return pokemonTableData(this.featureFlags.allowAllPokes(), this.languageStore.language(), this.metaService.meta().usage).map(group => ({
      group: group.group,
      data: group.data
        .filter(pokemon => matchesSearchFilters(pokemon.name, this.searchFilters()))
        .map(pokemon => {
          const subRows = customSetsByPokemon?.get(pokemon.name)

          return { ...pokemon, ...(subRows ? { subRows } : {}) }
        })
    }))
  }
}
