import { inject, Injectable } from "@angular/core"
import { NoopScrollStrategy } from "@angular/cdk/overlay"
import { MatDialog } from "@angular/material/dialog"
import { Router } from "@angular/router"
import { CalcStore } from "@store/calc-store"
import { Team, Pokemon } from "@multicalc/model"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { LanguageUrlService } from "@app/services/language-url.service"
import { PasteOverlayService } from "@app/services/paste-overlay.service"
import { SnackbarService } from "@app/services/snackbar.service"
import { FeatureFlagsStore } from "@store/feature-flags-store"
import { buildPasteDraft } from "@store/paste/paste-draft"
import { pasteTeamName, SharedTeam } from "@store/paste/shared-team"
import { PdfExportService } from "@store/user-data/pdf-export.service"
import { TeamListModalComponent } from "@features/modals/team-list-modal/team-list-modal.component"
import { TeamListPlayerInfo } from "@store/user-data/team-list-player-info"
import { uuid } from "@multicalc/utils"
import { getMoveset } from "@data/moveset-data"

@Injectable({
  providedIn: "root"
})
export class TeamsService {
  private store = inject(CalcStore)
  private pdfExportService = inject(PdfExportService)
  private snackBar = inject(SnackbarService)
  private dialog = inject(MatDialog)
  private router = inject(Router)
  private languageUrl = inject(LanguageUrlService)
  private featureFlags = inject(FeatureFlagsStore)
  private deviceDetector = inject(DeviceDetectorService)
  private pasteOverlay = inject(PasteOverlayService)

  activateTeam(team: Team) {
    this.store.activateTeam(team.id)
    return team.activePokemon()?.id
  }

  activateSecondTeam(team: Team, allowSecondTeamSelection: boolean, secondTeamIdSetter: (id: string | null) => void) {
    if (allowSecondTeamSelection && !this.store.team().isEmpty()) {
      secondTeamIdSetter(team.id)
      return team
    }

    return null
  }

  updateTeamName(name: string) {
    this.store.updateActiveTeamName(name)
  }

  async export(team: Team) {
    const pokemon = team.teamMembers.map(tm => tm.pokemon)
    const shouldUseSps = this.store.useSpsMode()
    const pasteDraft = await buildPasteDraft(team.id, team.name, pokemon, shouldUseSps, this.featureFlags.teraType())

    if (this.deviceDetector.isDesktop()) {
      this.router.navigate([this.languageUrl.link("paste")], { state: { pasteDraft } })
      return
    }

    await this.pasteOverlay.open(pasteDraft)
  }

  exportPdf(team: Team) {
    const ref = this.dialog.open(TeamListModalComponent, {
      data: { teamName: team.name },
      width: "40em",
      maxWidth: "95vw",
      maxHeight: "95vh",
      position: { top: "2em" },
      autoFocus: false,
      scrollStrategy: new NoopScrollStrategy()
    })

    ref.afterClosed().subscribe((playerInfo: TeamListPlayerInfo | undefined) => {
      if (!playerInfo) return
      this.pdfExportService.generatePdf(team, playerInfo)
    })
  }

  addNewTeam() {
    const teams = this.store.teams()
    const lastTeam = teams.length > 0 ? teams[teams.length - 1] : null

    if (lastTeam && lastTeam.isEmpty()) {
      this.activateTeam(lastTeam)
    } else {
      const newTeam = new Team(uuid(), false, `Team ${teams.length + 1}`, [])
      this.store.addTeam(newTeam)
      this.activateTeam(newTeam)
    }

    return this.store.team().activePokemon()?.id
  }

  deleteTeam(isMobile: boolean) {
    if (isMobile) {
      const activeTeamId = this.store.team().id
      const allTeams = this.store.teams()
      const newTeams = allTeams.filter(t => t.id !== activeTeamId)

      if (newTeams.length === 0) {
        const newTeam = new Team(uuid(), true, `Team ${newTeams.length + 1}`, [])
        this.store.updateTeams([newTeam])
      } else {
        const deletedIndex = allTeams.findIndex(t => t.id === activeTeamId)

        this.store.updateTeams(newTeams)

        const teamToActivate = newTeams[Math.max(0, deletedIndex - 1)]
        this.store.activateTeam(teamToActivate.id)
      }
    } else {
      const activeIndex = this.store.teams().findIndex(t => t.active)
      const inactiveTeams = this.store.teams().filter(t => !t.active)
      const newTeam = new Team(uuid(), true, `Team ${activeIndex + 1}`, [])
      inactiveTeams.splice(activeIndex, 0, newTeam)

      this.store.updateTeams(inactiveTeams)
    }

    if (!isMobile) {
      this.snackBar.open("Team deleted")
    }

    return this.store.team().activePokemon()?.id
  }

  pokemonImported(pokemon: Pokemon | Pokemon[], isMobile: boolean, teamName?: string) {
    const pokemonList = Array.isArray(pokemon) ? pokemon : [pokemon]

    const emptyTeam = new Team(uuid(), false, "", [])
    const importedTeam = pokemonList.reduce((team, p) => team.addMember(p), emptyTeam)
    const teamMembers = importedTeam.teamMembers

    if (isMobile) {
      const name = teamName || `Team ${this.store.teams().length + 1}`
      const newTeam = new Team(uuid(), false, name, teamMembers)
      this.store.addTeam(newTeam)
      this.activateTeam(newTeam)
    } else {
      const teamSlotToImport = this.store.teams().find(t => t.isEmpty())!
      const name = teamName || teamSlotToImport.name
      const teamToImport = new Team(uuid(), teamSlotToImport.active, name, teamMembers)
      this.store.replaceTeam(teamToImport, teamSlotToImport.id)
      this.activateTeam(teamToImport)
    }

    if (!isMobile) {
      this.snackBar.open("Team imported from PokePaste")
    }

    return {
      activePokemonId: this.store.team().activePokemon()?.id,
      teamIndex: this.store.teams().findIndex(t => t.id === this.store.team().id)
    }
  }

  importPasteTeam(pokemon: Pokemon[], team: SharedTeam, asOpponents: boolean) {
    if (asOpponents) {
      this.pokemonImportedAsOpponents(pokemon, pasteTeamName(team))
      return
    }

    const isMobile = !this.deviceDetector.isDesktop()

    if (!isMobile) {
      this.ensureCorrectTeamCount()
    }

    this.pokemonImported(pokemon, isMobile, team.name)
  }

  pokemonImportedAsOpponents(pokemon: Pokemon[], teamName: string) {
    const opponents = pokemon.map(p => this.withDefaultSps(p))
    const defaultSpsLoaded = opponents.some((p, index) => p !== pokemon[index])
    const team = opponents.reduce((t, p) => t.addMember(p), new Team(uuid(), false, teamName, []))

    this.store.addTransientTeam(team, defaultSpsLoaded)
    this.store.selectOpponentSource(team.id)
  }

  private withDefaultSps(pokemon: Pokemon): Pokemon {
    if (pokemon.totalSps > 0) return pokemon

    return pokemon.clone({ id: pokemon.id, sps: { ...getMoveset(pokemon.name)!.sps } })
  }

  ensureCorrectTeamCount() {
    const teams = this.store.teams()
    const remainder = teams.length % 4
    let teamsToAdd = 0

    if (remainder !== 0) {
      teamsToAdd = 4 - remainder
    } else if (teams.filter(t => t.isEmpty()).length < 2) {
      teamsToAdd = 4
    }

    if (teamsToAdd > 0) {
      const teamNumber = teams.length + 1

      for (let index = 0; index < teamsToAdd; index++) {
        this.store.addTeam(new Team(uuid(), false, `Team ${teamNumber + index}`, []))
      }
    }
  }

  moveEmptyListsToEnd(a: Team, b: Team): number {
    if (!a.isEmpty() === !b.isEmpty()) return 0

    return a.isEmpty() ? 1 : -1
  }

  cleanTeamsInChunks(teams: Team[]): Team[] {
    const result = [...teams]

    for (let i = 0; i <= result.length - 4;) {
      const chunk = result.slice(i, i + 4)
      const allDefault = chunk.every(team => team.isEmpty())

      const hasMoreAfterChunk = i + 4 < result.length

      const hasPrevChunk = i >= 4
      const prevChunk = hasPrevChunk ? result.slice(i - 4, i) : []
      const prevHasDefault = prevChunk.some(team => team.isEmpty())

      if (allDefault && (hasMoreAfterChunk || (hasPrevChunk && prevHasDefault))) {
        result.splice(i, 4)
      } else {
        i += 4
      }
    }

    return result
  }
}
