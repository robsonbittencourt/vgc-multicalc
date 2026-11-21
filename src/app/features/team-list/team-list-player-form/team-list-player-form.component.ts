import { Component, model } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { MatRadioButton, MatRadioGroup } from "@angular/material/radio"
import { InputComponent } from "@shared/input/input.component"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { dateFormatPlaceholder, maskDate, TeamListPlayerInfo } from "@store/user-data/team-list-player-info"

@Component({
  selector: "app-team-list-player-form",
  templateUrl: "./team-list-player-form.component.html",
  styleUrl: "./team-list-player-form.component.scss",
  imports: [FormsModule, MatRadioGroup, MatRadioButton, InputComponent, TranslatePipe]
})
export class TeamListPlayerFormComponent {
  info = model.required<TeamListPlayerInfo>()

  datePlaceholder() {
    return dateFormatPlaceholder(this.info().datePartOrder)
  }

  update<K extends keyof TeamListPlayerInfo>(field: K, value: TeamListPlayerInfo[K]) {
    this.info.update(info => ({ ...info, [field]: value }))
  }

  updateDate(event: Event) {
    const input = event.target as HTMLInputElement
    const masked = maskDate(input.value)

    input.value = masked
    this.update("dateOfBirth", masked)
  }
}
