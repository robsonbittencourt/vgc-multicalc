import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { TEAM_VS_MANY_IMAGES } from "@pages/how-to-use/how-to-use-team-vs-many/images/how-to-use-team-vs-many-images-ja"

@Component({
  selector: "app-how-to-use-team-vs-many-ja",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-team-vs-many-ja.component.html"
})
export class HowToUseTeamVsManyJaComponent {
  protected readonly images = TEAM_VS_MANY_IMAGES
}
