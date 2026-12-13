import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { TEAMS_IMAGES } from "@pages/how-to-use/how-to-use-teams/images/how-to-use-teams-images-de"

@Component({
  selector: "app-how-to-use-teams-de",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-teams-de.component.html"
})
export class HowToUseTeamsDeComponent {
  protected readonly images = TEAMS_IMAGES
}
