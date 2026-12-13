import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { MANY_VS_TEAM_IMAGES } from "@pages/how-to-use/how-to-use-many-vs-team/images/how-to-use-many-vs-team-images-ja"

@Component({
  selector: "app-how-to-use-many-vs-team-ja",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-many-vs-team-ja.component.html"
})
export class HowToUseManyVsTeamJaComponent {
  protected readonly images = MANY_VS_TEAM_IMAGES
}
