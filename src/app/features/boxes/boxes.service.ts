import { computed, inject, Injectable, linkedSignal, signal } from "@angular/core"
import { localizedTeamName } from "@app/i18n/team-name"
import { uiText, UiTextParams } from "@app/i18n/ui-text"
import { MetaService } from "@app/services/meta.service"
import { SnackbarService } from "@app/services/snackbar.service"
import { CalcStore } from "@store/calc-store"
import { BoxState, CustomSet } from "@store/custom-set"
import { FeatureFlagsStore } from "@store/feature-flags-store"
import { LanguageStore } from "@store/language-store"
import { ITEM_DETAILS } from "@data/item-data"
import { availableItemNames } from "@configuration/available-items"
import { searchOptions, searchSuggestions } from "@features/pokemon-build/tables/pokemon-table/pokemon-search"
import { pokemonTableData } from "@features/pokemon-build/tables/pokemon-table/pokemon-table-data"
import { searchText } from "@shared/localize/search-text"
import { localizedName } from "@data/i18n/localized-names"
import { BoxEntry, BoxFilter, customSetToEntry, FILTER_KINDS, FILTER_NAME_KIND, FilterKind } from "@features/boxes/box-entry"

export const BOX_SIZE = 80

const SUGGESTION_LIMITS = { total: 10, perKind: 5 }

export type BoxSuggestion = BoxFilter & { label: string }

@Injectable({ providedIn: "root" })
export class BoxesService {
  private store = inject(CalcStore)
  private snackbar = inject(SnackbarService)
  private featureFlags = inject(FeatureFlagsStore)
  private languageStore = inject(LanguageStore)
  private metaService = inject(MetaService)

  readonly selectedSetId = signal<string | null>(null)
  readonly dragged = signal<string | null>(null)
  readonly draggedMember = signal<string | null>(null)

  readonly hovered = linkedSignal<string | null, { box: number; index?: number } | undefined>({
    source: () => this.draggedMember(),
    computation: () => undefined
  })

  readonly activeBox = computed(() => Math.min(this.store.activeBox(), this.boxStates().length - 1))
  readonly filters = signal<BoxFilter[]>([])
  readonly query = signal("")

  readonly isFiltering = computed(() => this.filters().length > 0 || this.query().trim() !== "")

  readonly slots = computed(() => {
    const slots: (CustomSet | undefined)[] = []
    const unplaced: CustomSet[] = []

    for (const set of this.store.customSetsState()) {
      if (set.boxPosition === undefined || slots[set.boxPosition]) {
        unplaced.push(set)
      } else {
        slots[set.boxPosition] = set
      }
    }

    for (const set of unplaced) {
      slots[firstFree(slots, 0)] = set
    }

    return slots
  })

  private readonly boxStates = computed(() => {
    const boxes = [...this.store.boxesState()]
    const usedBoxes = Math.ceil(this.slots().length / BOX_SIZE)

    while (boxes.length < usedBoxes) boxes.push(nextBox(boxes))

    return boxes
  })

  readonly boxes = computed(() => {
    const slots = this.slots()

    return this.boxStates()
      .map((_, box) => Array.from({ length: BOX_SIZE }, (_, index) => slots[box * BOX_SIZE + index]))
      .map((sets, index) => {
        const entries = sets.map(set => (set ? customSetToEntry(set) : undefined))
        const filled = entries.filter(entry => entry !== undefined)

        return { index, name: this.boxName(this.boxStates()[index]), entries, filled, matches: filled.filter(entry => this.matches(entry)) }
      })
  })

  readonly teamName = computed(() => localizedTeamName(this.store.team().name, this.languageStore.language()))

  readonly destinationBox = computed(() => {
    const boxes = this.boxStates()
    const index = boxes.findIndex((_, box) => box >= this.activeBox() && this.freePosition(box) !== undefined)

    if (index === -1) return { index: boxes.length, name: this.boxName(nextBox(boxes)) }

    return { index, name: this.boxName(boxes[index]) }
  })

  readonly copyTarget = computed(() => {
    const hovered = this.hovered()
    const { index: box, name } = hovered && this.freePosition(hovered.box) !== undefined ? { index: hovered.box, name: this.boxName(this.boxStates()[hovered.box]) } : this.destinationBox()
    const position = hovered?.index === undefined ? this.freePosition(box)! : box * BOX_SIZE + hovered.index

    return { box, name, position }
  })

  private readonly options = computed<BoxSuggestion[]>(() => {
    const language = this.languageStore.language()
    const roster = pokemonTableData(this.featureFlags.allowAllPokes(), language, this.metaService.meta().usage).flatMap(group => group.data.map(pokemon => pokemon.name))
    const itemKeys = new Set(availableItemNames(this.featureFlags.allItems()))
    const items = Object.entries(ITEM_DETAILS).flatMap(([key, item]) => (key !== "none" && itemKeys.has(key) ? [item.name] : []))
    const values = searchOptions(roster, language)
    const saved = this.boxes().flatMap(box => box.filled)

    const available: Record<FilterKind, string[]> = {
      Pokémon: roster,
      Type: values.filter(option => option.kind === "Type").map(option => option.value),
      Move: values.filter(option => option.kind === "Move").map(option => option.value),
      Ability: values.filter(option => option.kind === "Ability").map(option => option.value),
      Item: items
    }

    return FILTER_KINDS.flatMap(kind => {
      const uniqueValues = new Set([...available[kind], ...saved.flatMap(entry => entry.values[kind])])

      return [...uniqueValues].map(value => ({ kind, value, label: this.label({ kind, value }) }))
    })
  })

  readonly suggestions = computed<BoxSuggestion[]>(() => {
    if (this.query().trim() === "") return []

    const candidates = this.boxes()
      .flatMap(box => box.filled)
      .filter(entry => this.matchesFilters(entry))

    const present = new Set(candidates.flatMap(entry => FILTER_KINDS.flatMap(kind => entry.values[kind].map(value => kind + value))))
    const options = this.options().filter(option => !this.hasFilter(option))

    return searchSuggestions(options, this.query(), option => present.has(option.kind + option.value), SUGGESTION_LIMITS)
  })

  label(filter: BoxFilter): string {
    return localizedName(FILTER_NAME_KIND[filter.kind], filter.value, this.languageStore.language())
  }

  matches(entry: BoxEntry): boolean {
    if (!this.matchesFilters(entry)) return false

    const query = searchText(this.query().trim())

    if (!query || searchText(entry.setName ?? "").includes(query)) return true

    return FILTER_KINDS.some(kind => entry.values[kind].some(value => [this.label({ kind, value }), value].some(name => searchText(name).includes(query))))
  }

  private matchesFilters(entry: BoxEntry): boolean {
    return this.filters().every(filter => entry.values[filter.kind].includes(filter.value))
  }

  hasFilter(filter: BoxFilter): boolean {
    return this.filters().some(f => f.kind === filter.kind && f.value === filter.value)
  }

  toggleFilter({ kind, value }: BoxFilter) {
    const exists = this.hasFilter({ kind, value })

    this.filters.update(filters => (exists ? filters.filter(f => f.kind !== kind || f.value !== value) : [...filters, { kind, value }]))
    this.query.set("")
  }

  clearFilters() {
    this.filters.set([])
    this.query.set("")
  }

  openBox(box: number) {
    this.store.openBox(box)
    this.clearFilters()
  }

  addBox() {
    this.store.updateBoxes([...this.boxStates(), nextBox(this.boxStates())])
    this.openBox(this.boxes().length - 1)
  }

  boxNameOf(setId: string): string {
    return this.boxes().find(box => box.filled.some(entry => entry.id === setId))?.name ?? ""
  }

  boxName({ name, number }: BoxState): string {
    return name || this.text("Box {number}", { number })
  }

  renameActiveBox(name: string) {
    this.store.updateBoxes(this.boxStates().map((box, index) => (index === this.activeBox() ? { ...box, name: name.trim() } : box)))
  }

  reorderBoxes(from: number, to: number) {
    const order = this.boxStates().map((_, index) => index)

    order.splice(to, 0, ...order.splice(from, 1))

    const positions = [...this.positions()].map(([setId, position]) => [setId, order.indexOf(Math.floor(position / BOX_SIZE)) * BOX_SIZE + (position % BOX_SIZE)] as const)

    this.store.updateBoxes(order.map(index => this.boxStates()[index]))
    this.store.arrangeBoxes(new Map(positions))
    this.store.openBox(order.indexOf(this.activeBox()))
  }

  deleteActiveBox() {
    this.selectSet(null)

    const deleted = this.activeBox()
    const remaining = this.boxStates().filter((_, index) => index !== deleted)
    const positions = this.positions()

    for (const [setId, position] of positions) {
      const box = Math.floor(position / BOX_SIZE)

      if (box === deleted) this.store.removeCustomSet(setId)
      if (box > deleted) positions.set(setId, position - BOX_SIZE)
    }

    this.store.arrangeBoxes(positions)
    this.store.updateBoxes(remaining.length ? remaining : [nextBox([])])
    this.store.openBox(Math.max(0, deleted - 1))
  }

  selectSet(setId: string | null) {
    if (this.store.isEditingCustomSet() && setId !== this.store.activeSetId()) {
      this.store.exitCustomSetEditMode()
    }

    this.selectedSetId.set(setId)
  }

  selectTeam(teamId: string) {
    this.selectSet(null)
    this.store.activateTeam(teamId)
  }

  canDropOnBox(box: number): boolean {
    return this.dragged() !== null && this.freePosition(box) !== undefined
  }

  dropOnBox(box: number, index?: number) {
    const dragged = this.dragged()
    const position = index === undefined ? this.freePosition(box) : box * BOX_SIZE + index

    this.dragged.set(null)

    if (!dragged || position === undefined || this.slots()[position]) return

    this.store.arrangeBoxes(this.positions().set(dragged, position))
  }

  dropOnBuild() {
    const dragged = this.dragged()

    this.dragged.set(null)

    if (!dragged || this.store.team().isFull()) return

    this.selectSet(null)
    this.copyToTeam(dragged)
  }

  copyToTeam(setId: string) {
    if (this.store.team().isFull()) {
      this.snackbar.open(this.text("{destination} is full", { destination: this.teamName() }))
      return
    }

    const name = this.store.findPokemonById(setId).name
    const pokemonId = this.store.addPokemonToTeam(name)

    this.store.copyPokemon(setId, pokemonId)
    this.store.activateTeamMemberByPokemonId(pokemonId)
    this.notifyCopy(name, this.teamName())
  }

  copyToBox(pokemonId: string, chosenBox?: number) {
    if (chosenBox !== undefined) {
      if (chosenBox === this.boxStates().length) this.store.updateBoxes([...this.boxStates(), nextBox(this.boxStates())])

      this.store.openBox(chosenBox)
    }

    const { box, name: destination, position } = this.copyTarget()

    if (box === this.boxStates().length) this.store.updateBoxes([...this.boxStates(), nextBox(this.boxStates())])

    const name = this.store.findPokemonById(pokemonId).name
    const setName = `${name} #${(this.store.customSetsByPokemon().get(name)?.length ?? 0) + 1}`

    this.store.arrangeBoxes(this.positions())
    this.store.saveToBox(pokemonId, setName, position)
    this.store.openBox(box)
    this.notifyCopy(name, destination)
  }

  private notifyCopy(name: string, destination: string) {
    this.snackbar.open(this.text("{pokemon} copied to {destination}", { pokemon: this.label({ kind: "Pokémon", value: name }), destination }))
  }

  private text(text: string, params: UiTextParams): string {
    return uiText(text, this.languageStore.language(), params)
  }

  duplicateSet(setId: string) {
    this.store.arrangeBoxes(this.positions())
    this.store.duplicateCustomSet(setId)
    this.selectSet(this.store.customSetsState().at(-1)!.id)
  }

  release(setId: string) {
    this.selectSet(null)
    this.store.arrangeBoxes(this.positions())
    this.store.removeCustomSet(setId)
  }

  private positions(): Map<string, number> {
    return new Map(this.slots().flatMap((set, position) => (set ? [[set.id, position] as const] : [])))
  }

  private freePosition(box: number): number | undefined {
    const position = firstFree(this.slots(), box * BOX_SIZE)

    return position < (box + 1) * BOX_SIZE ? position : undefined
  }
}

function nextBox(boxes: readonly BoxState[]): BoxState {
  return { number: Math.max(0, ...boxes.map(box => box.number)) + 1, name: "" }
}

function firstFree(slots: readonly unknown[], start: number): number {
  let position = start

  while (slots[position]) position++

  return position
}
