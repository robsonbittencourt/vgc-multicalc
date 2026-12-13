import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { TEAMS_IMAGES } from "@pages/how-to-use/how-to-use-teams/images/how-to-use-teams-images-ja"

@Component({
  selector: "app-how-to-use-teams-ja",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-teams-ja.component.html"
})
export class HowToUseTeamsJaComponent {
  protected readonly images = TEAMS_IMAGES
}
