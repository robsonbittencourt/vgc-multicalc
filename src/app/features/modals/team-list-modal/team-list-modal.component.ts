import { Component, inject, signal } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from "@angular/material/dialog"
import { TeamListPlayerFormComponent } from "@features/team-list/team-list-player-form/team-list-player-form.component"
import { detectDatePartOrder, readTeamListPlayerInfo, saveTeamListPlayerInfo, TeamListPlayerInfo } from "@store/user-data/team-list-player-info"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { LanguageStore } from "@store/language-store"
import { localizedTeamName } from "@app/i18n/team-name"

@Component({
  selector: "app-team-list-modal",
  templateUrl: "./team-list-modal.component.html",
  styleUrls: ["./team-list-modal.component.scss"],
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatButton, MatDialogClose, TeamListPlayerFormComponent, TranslatePipe]
})
export class TeamListModalComponent {
  data = inject(MAT_DIALOG_DATA)
  private dialogRef = inject(MatDialogRef<TeamListModalComponent>)

  private teamName = this.data.teamName && localizedTeamName(this.data.teamName, inject(LanguageStore).language())

  playerInfo = signal<TeamListPlayerInfo>(readTeamListPlayerInfo(detectDatePartOrder(), this.teamName))

  export() {
    saveTeamListPlayerInfo(this.playerInfo())
    this.dialogRef.close(this.playerInfo())
  }
}
