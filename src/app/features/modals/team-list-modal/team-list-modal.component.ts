import { Component, inject, signal } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from "@angular/material/dialog"
import { TeamListPlayerFormComponent } from "@features/team-list/team-list-player-form/team-list-player-form.component"
import { detectDatePartOrder, readTeamListPlayerInfo, saveTeamListPlayerInfo, TeamListPlayerInfo } from "@store/user-data/team-list-player-info"

@Component({
  selector: "app-team-list-modal",
  templateUrl: "./team-list-modal.component.html",
  styleUrls: ["./team-list-modal.component.scss"],
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatButton, MatDialogClose, TeamListPlayerFormComponent]
})
export class TeamListModalComponent {
  data = inject(MAT_DIALOG_DATA)
  private dialogRef = inject(MatDialogRef<TeamListModalComponent>)

  playerInfo = signal<TeamListPlayerInfo>(readTeamListPlayerInfo(detectDatePartOrder(), this.data.teamName))

  export() {
    saveTeamListPlayerInfo(this.playerInfo())
    this.dialogRef.close(this.playerInfo())
  }
}
