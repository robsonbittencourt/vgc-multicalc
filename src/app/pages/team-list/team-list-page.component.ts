import { Component, computed, inject, signal } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { MatIcon } from "@angular/material/icon"
import { TeamListPlayerFormComponent } from "@features/team-list/team-list-player-form/team-list-player-form.component"
import { SegmentedControlComponent, SegmentedOption } from "@shared/segmented-control/segmented-control.component"
import { WidgetComponent } from "@shared/widget/widget.component"
import { checkTeamListSize, teamListErrorMessage } from "@pages/team-list/team-list-error"
import { CalcStore } from "@store/calc-store"
import { PdfExportService } from "@store/user-data/pdf-export.service"
import { PokePasteParserService } from "@store/user-data/poke-paste-parser.service"
import { detectDatePartOrder, readTeamListPlayerInfo, saveTeamListPlayerInfo, TeamListPlayerInfo } from "@store/user-data/team-list-player-info"
import { Team, TeamMember } from "@multicalc/model"
import { uuid } from "@multicalc/utils"

const PLACEHOLDER = "Team in text format, or a PokePaste, VR Pastes or VGC Multi Calc paste link"

@Component({
  selector: "app-team-list-page",
  templateUrl: "./team-list-page.component.html",
  styleUrl: "./team-list-page.component.scss",
  imports: [MatButton, MatIcon, TeamListPlayerFormComponent, SegmentedControlComponent, WidgetComponent]
})
export class TeamListPageComponent {
  private calcStore = inject(CalcStore)
  private parser = inject(PokePasteParserService)
  private pdfExportService = inject(PdfExportService)

  readonly placeholder = PLACEHOLDER
  readonly pointsModeOptions: SegmentedOption<boolean>[] = [
    { value: true, label: "SP", dataCy: "team-list-points-mode-sp" },
    { value: false, label: "EV", dataCy: "team-list-points-mode-ev" }
  ]

  playerInfo = signal<TeamListPlayerInfo>(readTeamListPlayerInfo(detectDatePartOrder()))
  text = signal("")
  useSpsMode = signal(this.calcStore.useSpsMode())
  generating = signal(false)
  error = signal("")

  canGenerate = computed(() => !this.generating() && this.text().trim() !== "")

  updateText(event: Event) {
    this.text.set((event.target as HTMLTextAreaElement).value)
  }

  async generate() {
    this.generating.set(true)
    this.error.set("")

    try {
      const { name, pokemon } = await this.parser.parseTeam(this.text().trim(), this.useSpsMode())

      checkTeamListSize(pokemon.length)

      if (!this.playerInfo().battleTeamName && name) this.playerInfo.update(info => ({ ...info, battleTeamName: name }))

      const info = this.playerInfo()
      const team = new Team(
        uuid(),
        false,
        name || info.battleTeamName || "Team List",
        pokemon.map(p => new TeamMember(p))
      )

      saveTeamListPlayerInfo(info)
      await this.pdfExportService.generatePdf(team, info)
    } catch (error) {
      this.error.set(teamListErrorMessage(error, this.useSpsMode()))
    } finally {
      this.generating.set(false)
    }
  }
}
