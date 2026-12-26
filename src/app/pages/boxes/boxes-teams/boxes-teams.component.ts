import { afterNextRender, Component, computed, CUSTOM_ELEMENTS_SCHEMA, ElementRef, inject, Injector, signal, viewChildren } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { MatButton } from "@angular/material/button"
import { MatFormField } from "@angular/material/form-field"
import { MatInput } from "@angular/material/input"
import { ImportPokemonButtonComponent } from "@features/buttons/import-pokemon-button/import-pokemon-button.component"
import { TeamsService } from "@features/team/teams.service"
import { Pokemon } from "@multicalc/model"
import { stateToEntry } from "@features/boxes/box-entry"
import { BoxSpriteComponent } from "@features/boxes/box-sprite/box-sprite.component"
import { BoxesService } from "@features/boxes/boxes.service"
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
  private injector = inject(Injector)

  typedTeamName = signal<string | null>(null)
  dropTarget = signal<string | null>(null)

  draggedTeamIndex = signal<number | null>(null)

  private teamCards = viewChildren<ElementRef<HTMLElement>>("teamCard")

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

        return { ...entry, dimmed: dimmed && !this.boxes.matches(entry) }
      })
    }))
  })

  private importedTeamName?: string

  moveSelection(event: Event, index: number) {
    event.preventDefault()

    const team = this.teams()[index]

    if (!team) return

    this.boxes.selectTeam(team.id)
    this.teamCards()[index].nativeElement.focus()
  }

  deleteWithKeyboard(event: Event) {
    event.preventDefault()

    if ((event as KeyboardEvent).repeat) return

    this.deleteTeam()
    afterNextRender(() => this.teamCards()[this.teams().findIndex(team => team.active)].nativeElement.focus(), { injector: this.injector })
  }

  dragTeam(event: DragEvent, index: number) {
    event.dataTransfer?.setData("text/plain", this.teams()[index].id)
    setTimeout(() => this.draggedTeamIndex.set(index))
  }

  endTeamDrag() {
    this.draggedTeamIndex.set(null)
    this.dropTarget.set(null)
  }

  dragOver(event: DragEvent, teamId: string) {
    if (this.draggedTeamIndex() === null) return

    event.preventDefault()
    this.dropTarget.set(teamId)
  }

  drop(event: DragEvent, teamId: string) {
    event.preventDefault()

    const draggedTeamIndex = this.draggedTeamIndex()

    if (draggedTeamIndex === null) return

    this.store.reorderTeams(
      draggedTeamIndex,
      this.teams().findIndex(team => team.id === teamId)
    )
    this.endTeamDrag()
  }

  createTeam() {
    this.boxes.selectSet(null)
    this.teamsService.addNewTeam()
  }

  deleteTeam() {
    const deletedIndex = this.teams().findIndex(team => team.active)

    this.boxes.selectSet(null)
    this.teamsService.deleteTeam(true)

    const teams = this.teams()

    this.store.activateTeam(teams[Math.min(deletedIndex, teams.length - 1)].id)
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
