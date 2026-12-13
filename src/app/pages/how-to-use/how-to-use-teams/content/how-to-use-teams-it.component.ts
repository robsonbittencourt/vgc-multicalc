import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { TEAMS_IMAGES } from "@pages/how-to-use/how-to-use-teams/images/how-to-use-teams-images-it"

@Component({
  selector: "app-how-to-use-teams-it",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-teams-it.component.html"
})
export class HowToUseTeamsItComponent {
  protected readonly images = TEAMS_IMAGES
}
