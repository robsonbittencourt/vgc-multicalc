import { Component, computed, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { MatButton } from "@angular/material/button"
import { MatFormField } from "@angular/material/form-field"
import { MatInput } from "@angular/material/input"
import { ImportPokemonButtonComponent } from "@features/buttons/import-pokemon-button/import-pokemon-button.component"
import { TeamsService } from "@features/team/teams.service"
import { Pokemon } from "@multicalc/model"
import { stateToEntry } from "@pages/boxes/box-entry"
import { BoxSpriteComponent } from "@pages/boxes/box-sprite/box-sprite.component"
import { BoxesService } from "@pages/boxes/boxes.service"
import { TeamNamePipe } from "@shared/localize/team-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { WidgetComponent } from "@shared/widget/widget.component"
import { CalcStore } from "@store/calc-store"

const TEAM_SIZE = 6

@Component({
  selector: "app-boxes-teams",
  templateUrl: "./boxes-teams.component.html",
  styleUrl: "./boxes-teams.component.scss",
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [WidgetComponent, MatFormField, MatInput, MatButton, FormsModule, ImportPokemonButtonComponent, BoxSpriteComponent, TeamNamePipe, TranslatePipe]
})
export class BoxesTeamsComponent {
  store = inject(CalcStore)
  boxes = inject(BoxesService)
  private teamsService = inject(TeamsService)

  typedTeamName = signal<string | null>(null)
  dropTarget = signal<string | null>(null)

  draggedTeamIndex = signal<number | null>(null)

  teams = computed(() => {
    const dimmed = this.boxes.isFiltering()

    return this.store.teamsState().map(team => ({
      id: team.id,
      name: team.name,
      active: team.active,
      slots: Array.from({ length: TEAM_SIZE }, (_, index) => {
        const member = team.teamMembers[index]

        if (!member) return undefined

        const entry = stateToEntry(member.pokemon)

        return { ...entry, selected: team.active && member.active && this.boxes.selectedSetId() === null, dimmed: dimmed && !this.boxes.matches(entry) }
      })
    }))
  })

  private importedTeamName?: string

  dragTeam(event: DragEvent, index: number) {
    event.dataTransfer?.setData("text/plain", this.teams()[index].id)
    setTimeout(() => this.draggedTeamIndex.set(index))
  }

  endTeamDrag() {
    this.draggedTeamIndex.set(null)
    this.dropTarget.set(null)
  }

  drag(event: DragEvent, teamId: string, id: string, index: number) {
    event.stopPropagation()
    event.dataTransfer?.setData("text/plain", id)
    setTimeout(() => this.boxes.dragged.set({ source: "team", id, teamId, index }))
  }

  dragOver(event: DragEvent, teamId: string) {
    if (this.draggedTeamIndex() === null && !this.boxes.canDropOnTeam(teamId)) return

    event.preventDefault()
    this.dropTarget.set(teamId)
  }

  drop(event: DragEvent, teamId: string, index?: number) {
    event.preventDefault()
    event.stopPropagation()
    this.dropTarget.set(null)

    const draggedTeamIndex = this.draggedTeamIndex()

    if (draggedTeamIndex === null) {
      this.boxes.dropOnTeam(teamId, index)
      return
    }

    this.store.reorderTeams(
      draggedTeamIndex,
      this.teams().findIndex(team => team.id === teamId)
    )
    this.draggedTeamIndex.set(null)
  }

  createTeam() {
    this.boxes.selectSet(null)
    this.teamsService.addNewTeam()
  }

  deleteTeam() {
    this.boxes.selectSet(null)
    this.teamsService.deleteTeam(true)
  }

  exportPdf() {
    this.teamsService.exportPdf(this.store.team())
  }

  export() {
    this.teamsService.export(this.store.team())
  }

  updateTeamName(event: Event) {
    const name = (event.target as HTMLInputElement).value

    this.typedTeamName.set(name)
    this.teamsService.updateTeamName(name)
  }

  teamNameImported(name: string) {
    this.importedTeamName = name
  }

  pokemonImported(pokemon: Pokemon | Pokemon[]) {
    this.boxes.selectSet(null)
    this.teamsService.pokemonImported(pokemon, true, this.importedTeamName)
    this.importedTeamName = undefined
  }
}
