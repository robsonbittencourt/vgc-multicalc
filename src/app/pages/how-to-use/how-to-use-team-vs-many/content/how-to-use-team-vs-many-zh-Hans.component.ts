import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { TEAM_VS_MANY_IMAGES } from "@pages/how-to-use/how-to-use-team-vs-many/images/how-to-use-team-vs-many-images-zh-Hans"

@Component({
  selector: "app-how-to-use-team-vs-many-zh-hans",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-team-vs-many-zh-Hans.component.html"
})
export class HowToUseTeamVsManyZhHansComponent {
  protected readonly images = TEAM_VS_MANY_IMAGES
}
