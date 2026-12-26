import { NgTemplateOutlet } from "@angular/common"
import { Component, computed, inject, input, linkedSignal, output, signal } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { BoxEntry } from "@features/boxes/box-entry"
import { BoxSpriteComponent } from "@features/boxes/box-sprite/box-sprite.component"
import { BOX_SIZE, BoxesService, BoxSuggestion } from "@features/boxes/boxes.service"
import { InputComponent } from "@shared/input/input.component"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { PokemonSearchInputComponent } from "@shared/pokemon-search-input/pokemon-search-input.component"
import { WidgetComponent } from "@shared/widget/widget.component"

const GRID_COLUMNS = 10

type Direction = { row: number; column: number }

const DIRECTIONS: Record<string, Direction> = {
  ArrowLeft: { row: 0, column: -1 },
  ArrowRight: { row: 0, column: 1 },
  ArrowUp: { row: -1, column: 0 },
  ArrowDown: { row: 1, column: 0 }
}

@Component({
  selector: "app-pokemon-boxes",
  templateUrl: "./pokemon-boxes.component.html",
  styleUrl: "./pokemon-boxes.component.scss",
  imports: [NgTemplateOutlet, MatButton, InputComponent, WidgetComponent, PokemonSearchInputComponent, BoxSpriteComponent, LocalizeNamePipe, TranslatePipe]
})
export class PokemonBoxesComponent {
  boxes = inject(BoxesService)

  readonly boxSize = BOX_SIZE

  isOver = input(false)
  picking = input(false)

  picked = output<string>()

  dropTarget = signal<string | null>(null)
  draggedBox = signal<number | null>(null)
  highlighted = signal(0)
  typedBoxName = signal<string | null>(null)

  activeBox = computed(() => this.boxes.boxes()[this.boxes.activeBox()])

  confirmingDelete = linkedSignal<unknown, boolean>({
    source: () => ({ box: this.activeBox(), filtering: this.boxes.isFiltering() }),
    computation: () => false
  })

  shownEntries = computed(() => {
    const { entries } = this.activeBox()

    if (!this.picking()) return entries

    const lastFilled = Math.max(-1, ...entries.map((entry, index) => (entry ? index : -1)))

    return entries.slice(0, (Math.floor(lastFilled / GRID_COLUMNS) + 1) * GRID_COLUMNS)
  })

  boxesWithMatches = computed(() => this.boxes.boxes().filter(box => box.matches.length > 0))

  private visibleCells = computed(() => {
    const grids = this.boxes.isFiltering() ? this.boxesWithMatches().map(box => box.matches) : [this.activeBox().entries]
    let firstRow = 0

    return grids.flatMap(entries => {
      const start = firstRow

      firstRow += Math.ceil(entries.length / GRID_COLUMNS)

      return entries.flatMap((entry, index) => (entry ? [{ entry, row: start + Math.floor(index / GRID_COLUMNS), column: index % GRID_COLUMNS }] : []))
    })
  })

  search(value: string) {
    this.boxes.query.set(value)
    this.highlighted.set(0)
  }

  onKeydown(event: KeyboardEvent) {
    const suggestions = this.boxes.suggestions()

    if (event.key === "Backspace" && this.boxes.query() === "") {
      this.boxes.filters.update(filters => filters.slice(0, -1))
    }

    if (event.key === "Escape") {
      this.boxes.query.set("")
    }

    if ((event.key === "Enter" || (event.key === "Tab" && !event.shiftKey)) && suggestions.length > 0) {
      event.preventDefault()
      this.choose(suggestions[this.highlighted()])
    }

    if (suggestions.length > 0 && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault()

      const step = event.key === "ArrowDown" ? 1 : -1

      this.highlighted.update(index => (index + step + suggestions.length) % suggestions.length)
    }
  }

  choose(suggestion: BoxSuggestion) {
    this.boxes.toggleFilter(suggestion)
    this.highlighted.set(0)
  }

  deleteBox() {
    if (this.activeBox().filled.length > 0) {
      this.confirmingDelete.set(true)
      return
    }

    this.boxes.deleteActiveBox()
  }

  renameBox(name: string) {
    this.typedBoxName.set(name)
    this.boxes.renameActiveBox(name)
  }

  drag(event: DragEvent, entry: BoxEntry) {
    event.dataTransfer?.setData("text/plain", entry.id)
    setTimeout(() => this.boxes.dragged.set(entry.id))
  }

  onEntryClick(entry: BoxEntry) {
    if (this.picking()) {
      this.picked.emit(entry.id)
    } else {
      this.select(entry)
    }
  }

  onEntryDoubleClick(entry: BoxEntry) {
    if (this.picking()) return

    this.boxes.copyToTeam(entry.id)
  }

  private select(entry: BoxEntry) {
    this.boxes.selectSet(entry.id)
  }

  onBoxKeydown(event: KeyboardEvent) {
    const selected = this.boxes.selectedSetId()

    if (event.key === "Enter" && !event.repeat && selected) {
      event.preventDefault()

      if (this.picking()) {
        this.picked.emit(selected)
      } else {
        this.boxes.copyToTeam(selected)
      }

      return
    }

    if (!this.picking() && (event.key === "Delete" || event.key === "Backspace") && !event.repeat && selected) {
      event.preventDefault()

      const neighbor = this.nextEntry(DIRECTIONS["ArrowRight"]) ?? this.nextEntry(DIRECTIONS["ArrowLeft"])

      this.boxes.release(selected)
      this.focusEntry(event, neighbor)
      return
    }

    const direction = DIRECTIONS[event.key]

    if (!direction) return

    event.preventDefault()

    this.focusEntry(event, this.nextEntry(direction))
  }

  private focusEntry(event: KeyboardEvent, entry: BoxEntry | undefined) {
    if (!entry) return

    this.select(entry)
    ;(event.currentTarget as HTMLElement).querySelector<HTMLElement>(`[data-set-id="${entry.id}"]`)?.focus()
  }

  private nextEntry(direction: Direction): BoxEntry | undefined {
    const cells = this.visibleCells()
    const index = cells.findIndex(cell => cell.entry.id === this.boxes.selectedSetId())

    if (index === -1) return undefined
    if (direction.column !== 0) return cells[index + direction.column]?.entry

    const current = cells[index]
    const distance = (cell: Direction) => Math.abs(cell.row - current.row) * GRID_COLUMNS + Math.abs(cell.column - current.column)

    return cells.filter(cell => (cell.row - current.row) * direction.row > 0).sort((a, b) => distance(a) - distance(b))[0]?.entry
  }

  hoverTab(box: number) {
    if (!this.boxes.draggedMember() || this.boxes.boxes()[box].filled.length === BOX_SIZE) return

    this.boxes.hovered.set({ box })
  }

  hoverSlot(index: number) {
    if (!this.boxes.draggedMember()) return

    this.boxes.hovered.set({ box: this.boxes.activeBox(), index })
  }

  isCopySlot(index: number): boolean {
    if (!this.isOver() || !this.boxes.draggedMember()) return false

    return this.boxes.copyTarget().position === this.boxes.activeBox() * BOX_SIZE + index
  }

  dragBox(event: DragEvent, box: number) {
    event.dataTransfer?.setData("text/plain", this.boxes.boxes()[box].name)
    setTimeout(() => this.draggedBox.set(box))
  }

  endBoxDrag() {
    this.draggedBox.set(null)
    this.dropTarget.set(null)
  }

  dragOverSlot(event: DragEvent, index: number) {
    if (!this.boxes.dragged()) return

    event.preventDefault()
    this.dropTarget.set(`slot-${index}`)
  }

  dragOverTab(event: DragEvent, box: number) {
    if (this.draggedBox() === null && !this.boxes.canDropOnBox(box)) return

    event.preventDefault()
    this.dropTarget.set(`tab-${box}`)
  }

  dropOnTab(event: DragEvent, box: number) {
    const draggedBox = this.draggedBox()

    if (draggedBox === null) {
      this.drop(event, box)
      return
    }

    event.preventDefault()
    this.boxes.reorderBoxes(draggedBox, box)
    this.endBoxDrag()
  }

  drop(event: DragEvent, box: number, index?: number) {
    event.preventDefault()
    this.dropTarget.set(null)
    this.boxes.dropOnBox(box, index)
  }
}
