import { NgTemplateOutlet } from "@angular/common"
import { Component, computed, inject, signal } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { MatIcon } from "@angular/material/icon"
import { BoxEntry } from "@pages/boxes/box-entry"
import { BoxSpriteComponent } from "@pages/boxes/box-sprite/box-sprite.component"
import { BOX_SIZE, BoxesService, BoxSuggestion } from "@pages/boxes/boxes.service"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { WidgetComponent } from "@shared/widget/widget.component"

const TYPES = ["Normal", "Fire", "Water", "Electric", "Grass", "Ice", "Fighting", "Poison", "Ground", "Flying", "Psychic", "Bug", "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy"]

@Component({
  selector: "app-pokemon-boxes",
  templateUrl: "./pokemon-boxes.component.html",
  styleUrl: "./pokemon-boxes.component.scss",
  imports: [NgTemplateOutlet, WidgetComponent, MatButton, MatIcon, BoxSpriteComponent, LocalizeNamePipe, TranslatePipe]
})
export class PokemonBoxesComponent {
  boxes = inject(BoxesService)

  readonly types = TYPES
  readonly boxSize = BOX_SIZE

  dropTarget = signal<string | null>(null)
  highlighted = signal(0)

  hasTypeFilter = computed(() => this.boxes.filters().some(filter => filter.kind === "Type"))
  boxesWithMatches = computed(() => this.boxes.boxes().filter(box => box.matches.length > 0))

  typeColor(type: string): string {
    return `var(--type-${type.toLowerCase()})`
  }

  search(event: Event) {
    this.boxes.query.set((event.target as HTMLInputElement).value)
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

  drag(event: DragEvent, entry: BoxEntry) {
    event.dataTransfer?.setData("text/plain", entry.id)
    setTimeout(() => this.boxes.dragged.set({ source: "box", id: entry.id }))
  }

  select(entry: BoxEntry) {
    this.boxes.selectSet(entry.id)
  }

  addToTeam(entry: BoxEntry) {
    this.boxes.addToActiveTeam(entry.id)
  }

  dragOverSlot(event: DragEvent, index: number) {
    event.preventDefault()
    this.dropTarget.set(`slot-${index}`)
  }

  dragOverTab(event: DragEvent, box: number) {
    if (!this.boxes.canDropOnBox(box)) return

    event.preventDefault()
    this.dropTarget.set(`tab-${box}`)
  }

  drop(event: DragEvent, box: number, index?: number) {
    event.preventDefault()
    this.dropTarget.set(null)
    this.boxes.dropOnBox(box, index)
  }
}
