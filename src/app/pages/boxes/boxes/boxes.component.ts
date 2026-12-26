import { Component, computed, effect, inject, linkedSignal, OnDestroy, OnInit, signal, untracked, viewChild } from "@angular/core"
import { TeamComponent } from "@features/team/team/team.component"
import { BoxesHistoryService } from "@pages/boxes/boxes-history.service"
import { BoxesService } from "@features/boxes/boxes.service"
import { customSetToEntry } from "@features/boxes/box-entry"
import { BoxSpriteComponent } from "@features/boxes/box-sprite/box-sprite.component"
import { BoxesTeamsComponent } from "@pages/boxes/boxes-teams/boxes-teams.component"
import { PokemonBoxesComponent } from "@features/boxes/pokemon-boxes/pokemon-boxes.component"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { CalcStore } from "@store/calc-store"
import { FieldStore } from "@store/field-store"
import { AutomaticFieldService } from "@store/automatic-field/automatic-field-service"
import { FIELD_CONTEXT } from "@store/tokens/field-context.token"

@Component({
  selector: "app-boxes",
  templateUrl: "./boxes.component.html",
  styleUrl: "./boxes.component.scss",
  imports: [TeamComponent, BoxesTeamsComponent, PokemonBoxesComponent, BoxSpriteComponent, TranslatePipe],
  providers: [BoxesService, BoxesHistoryService, FieldStore, AutomaticFieldService, { provide: FIELD_CONTEXT, useValue: "type" }],
  host: { "(dragend)": "boxes.dragged.set(null)", "(document:keydown)": "onKeydown($event)" }
})
export class BoxesComponent implements OnInit, OnDestroy {
  store = inject(CalcStore)
  boxes = inject(BoxesService)
  private history = inject(BoxesHistoryService)

  teamComponent = viewChild.required(TeamComponent)

  pokemonId = computed(() => this.boxes.selectedSetId() ?? this.store.team().activePokemon()?.id)

  draggedPokemon = computed(() => {
    const set = this.store.customSetsState().find(set => set.id === this.boxes.dragged())

    return set && customSetToEntry(set)
  })

  isOverBuild = linkedSignal<string | null, boolean>({
    source: () => this.boxes.dragged(),
    computation: () => false
  })

  isOverBox = signal(false)

  constructor() {
    effect(() => {
      if (this.pokemonId() === undefined) return

      untracked(() => this.teamComponent().addingPokemon.set(false))
    })
  }

  ngOnInit() {
    this.store.clearActiveSet()
    this.store.updateSecondAttacker("")
    this.store.activateTeamMember(this.store.team().activePokemonIndex())
  }

  onKeydown(event: KeyboardEvent) {
    const key = event.key.toLowerCase()

    if (!(event.ctrlKey || event.metaKey) || event.altKey || (key !== "z" && key !== "y")) return
    if (isTextField(event.target as HTMLElement) || this.boxes.dragged() || this.boxes.draggedMember()) return

    event.preventDefault()

    if (key === "y" || event.shiftKey) {
      this.history.redo()
    } else {
      this.history.undo()
    }
  }

  dragOverBuild(event: DragEvent) {
    if (this.store.team().isFull()) return

    event.preventDefault()
  }

  dropOnBuild(event: DragEvent) {
    event.preventDefault()
    this.boxes.dropOnBuild()
  }

  ngOnDestroy() {
    this.store.clearActiveSet()
  }
}

function isTextField(element: HTMLElement): boolean {
  if (element.isContentEditable || element instanceof HTMLTextAreaElement) return true

  return element instanceof HTMLInputElement && !["range", "checkbox", "radio", "button"].includes(element.type)
}
