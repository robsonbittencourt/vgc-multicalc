import { Component, computed, effect, inject, OnDestroy, OnInit, untracked, viewChild } from "@angular/core"
import { TeamComponent } from "@features/team/team/team.component"
import { BoxesService } from "@pages/boxes/boxes.service"
import { BoxesTeamsComponent } from "@pages/boxes/boxes-teams/boxes-teams.component"
import { PokemonBoxesComponent } from "@pages/boxes/pokemon-boxes/pokemon-boxes.component"
import { CalcStore } from "@store/calc-store"
import { FieldStore } from "@store/field-store"
import { AutomaticFieldService } from "@store/automatic-field/automatic-field-service"
import { FIELD_CONTEXT } from "@store/tokens/field-context.token"

@Component({
  selector: "app-boxes",
  templateUrl: "./boxes.component.html",
  styleUrl: "./boxes.component.scss",
  imports: [TeamComponent, BoxesTeamsComponent, PokemonBoxesComponent],
  providers: [BoxesService, FieldStore, AutomaticFieldService, { provide: FIELD_CONTEXT, useValue: "type" }],
  host: { "(dragend)": "boxes.dragged.set(null)" }
})
export class BoxesComponent implements OnInit, OnDestroy {
  store = inject(CalcStore)
  boxes = inject(BoxesService)

  teamComponent = viewChild.required(TeamComponent)

  pokemonId = computed(() => this.boxes.selectedSetId() ?? this.store.team().activePokemon()?.id)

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

  ngOnDestroy() {
    this.store.clearActiveSet()
  }
}
