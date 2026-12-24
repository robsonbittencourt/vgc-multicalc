import { computed, inject, Injectable, signal } from "@angular/core"
import { patchState } from "@ngrx/signals"
import { SnackbarService } from "@app/services/snackbar.service"
import { CalcStore } from "@store/calc-store"
import { CustomSet } from "@store/custom-set"
import { LanguageStore } from "@store/language-store"
import { localizedName } from "@data/i18n/localized-names"
import { BoxEntry, BoxFilter, customSetToEntry, FILTER_KINDS, FILTER_NAME_KIND } from "@pages/boxes/box-entry"

export const BOX_SIZE = 30

const INITIAL_BOXES = 3
const UNDO_DURATION = 6000
const MAX_SUGGESTIONS = 10
const MAX_SUGGESTIONS_PER_KIND = 5

export type Dragged = { source: "box"; id: string } | { source: "team"; id: string; teamId: string; index: number }

export type BoxSuggestion = BoxFilter & { label: string; count: number }

@Injectable()
export class BoxesService {
  private store = inject(CalcStore)
  private snackbar = inject(SnackbarService)
  private languageStore = inject(LanguageStore)

  readonly selectedSetId = signal<string | null>(null)
  readonly dragged = signal<Dragged | null>(null)
  readonly activeBox = signal(0)
  readonly filters = signal<BoxFilter[]>([])
  readonly query = signal("")

  private readonly minimumBoxes = signal(INITIAL_BOXES)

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

  readonly boxes = computed(() => {
    const slots = this.slots()
    const quantity = Math.max(this.minimumBoxes(), Math.ceil(slots.length / BOX_SIZE))

    return Array.from({ length: quantity }, (_, box) => Array.from({ length: BOX_SIZE }, (_, index) => slots[box * BOX_SIZE + index])).map((sets, index) => {
      const entries = sets.map(set => (set ? customSetToEntry(set) : undefined))
      const filled = entries.filter(entry => entry !== undefined)

      return { index, entries, filled, matches: filled.filter(entry => this.matches(entry)) }
    })
  })

  readonly suggestions = computed<BoxSuggestion[]>(() => {
    const query = this.query().trim().toLowerCase()

    if (!query) return []

    const pool = this.boxes().flatMap(box => box.filled)
    const candidates = pool.filter(entry => this.matchesFilters(entry))
    const startsWith = (suggestion: BoxSuggestion) => Number(suggestion.label.toLowerCase().startsWith(query))
    const compare = (a: BoxSuggestion, b: BoxSuggestion) => startsWith(b) - startsWith(a) || b.count - a.count

    return FILTER_KINDS.flatMap(kind => {
      const counts = new Map<string, number>()

      for (const value of candidates.flatMap(entry => [...entry.values[kind]])) {
        counts.set(value, (counts.get(value) ?? 0) + 1)
      }

      return [...counts]
        .map(([value, count]) => ({ kind, value, count, label: this.label({ kind, value }) }))
        .filter(suggestion => suggestion.label.toLowerCase().includes(query))
        .sort(compare)
        .slice(0, MAX_SUGGESTIONS_PER_KIND)
    })
      .sort((a, b) => startsWith(b) - startsWith(a))
      .slice(0, MAX_SUGGESTIONS)
  })

  label(filter: BoxFilter): string {
    return localizedName(FILTER_NAME_KIND[filter.kind], filter.value, this.languageStore.language())
  }

  matches(entry: BoxEntry): boolean {
    if (!this.matchesFilters(entry)) return false

    const query = this.query().trim().toLowerCase()

    if (!query || entry.setName?.toLowerCase().includes(query)) return true

    return FILTER_KINDS.some(kind => entry.values[kind].some(value => this.label({ kind, value }).toLowerCase().includes(query)))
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
    this.activeBox.set(box)
    this.clearFilters()
  }

  addBox() {
    this.minimumBoxes.set(this.boxes().length + 1)
    this.openBox(this.boxes().length - 1)
  }

  selectSet(setId: string | null) {
    if (this.store.isEditingCustomSet() && setId !== this.store.activeSetId()) {
      this.store.exitCustomSetEditMode()
    }

    this.selectedSetId.set(setId)
  }

  selectTeam(teamId: string, pokemonId?: string) {
    this.selectSet(null)
    this.store.activateTeam(teamId)

    if (pokemonId) {
      this.store.activateTeamMemberByPokemonId(pokemonId)
    }
  }

  canDropOnTeam(teamId: string): boolean {
    const dragged = this.dragged()

    if (!dragged) return false
    if (dragged.source === "team" && dragged.teamId === teamId) return true

    return !this.store
      .teams()
      .find(team => team.id === teamId)!
      .isFull()
  }

  canDropOnBox(box: number): boolean {
    return this.dragged() !== null && this.freePosition(box) !== undefined
  }

  dropOnTeam(teamId: string, index?: number) {
    const dragged = this.dragged()

    if (!dragged || !this.canDropOnTeam(teamId)) return

    if (dragged.source === "team" && dragged.teamId === teamId) {
      this.reorder(teamId, dragged.index, index)
    } else {
      this.addToTeam(dragged, teamId)
    }

    this.dragged.set(null)
  }

  addToActiveTeam(id: string) {
    const team = this.store.team()

    if (team.isFull()) {
      this.snackbar.open("Team is full")
      return
    }

    this.addToTeam({ source: "box", id }, team.id)
  }

  private reorder(teamId: string, from: number, to?: number) {
    this.selectTeam(teamId)

    const last = this.store.team().teamMembers.length - 1

    this.store.reorderTeamMembers(from, Math.min(to ?? last, last))
  }

  private addToTeam(dragged: Dragged, teamId: string) {
    const name = this.store.findPokemonById(dragged.id).name

    this.selectTeam(teamId)

    const pokemonId = this.store.addPokemonToTeam(name)

    this.store.copyPokemon(dragged.id, pokemonId)
    this.store.activateTeamMemberByPokemonId(pokemonId)
  }

  dropOnBox(box: number, index?: number) {
    const dragged = this.dragged()
    const position = index === undefined ? this.freePosition(box) : box * BOX_SIZE + index

    this.dragged.set(null)

    if (!dragged || position === undefined || this.slots()[position]) return

    if (dragged.source === "box") {
      this.store.arrangeBoxes(this.positions().set(dragged.id, position))
      return
    }

    const undo = this.snapshot()
    const name = this.store.findPokemonById(dragged.id).name
    const setName = `${name} #${(this.store.customSetsByPokemon().get(name)?.length ?? 0) + 1}`

    this.store.arrangeBoxes(this.positions())

    const setId = this.store.saveToBox(dragged.id, setName, position)

    this.selectSet(setId)
    this.store.editBoxSet(setId)
    this.snackbar.openWithAction("Set saved", "Undo", undo, UNDO_DURATION)
  }

  duplicateSet(setId: string) {
    this.store.arrangeBoxes(this.positions())
    this.store.duplicateCustomSet(setId)
    this.selectSet(this.store.customSetsState().at(-1)!.id)
  }

  deleteSet(setId: string) {
    this.selectSet(null)

    const undo = this.snapshot()

    this.store.arrangeBoxes(this.positions())
    this.store.removeCustomSet(setId)
    this.snackbar.openWithAction("Set deleted", "Undo", undo, UNDO_DURATION)
  }

  private positions(): Map<string, number> {
    return new Map(this.slots().flatMap((set, position) => (set ? [[set.id, position] as const] : [])))
  }

  private freePosition(box: number): number | undefined {
    const position = firstFree(this.slots(), box * BOX_SIZE)

    return position < (box + 1) * BOX_SIZE ? position : undefined
  }

  private snapshot(): () => void {
    const teamsState = this.store.teamsState()
    const customSetsState = this.store.customSetsState()

    return () => {
      this.store.clearActiveSet()
      this.selectedSetId.set(null)
      patchState(this.store, () => ({ teamsState, customSetsState }))
    }
  }
}

function firstFree(slots: readonly unknown[], start: number): number {
  let position = start

  while (slots[position]) position++

  return position
}
