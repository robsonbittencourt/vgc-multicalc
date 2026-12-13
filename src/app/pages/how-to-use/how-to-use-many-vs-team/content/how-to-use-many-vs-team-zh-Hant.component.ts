import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { MANY_VS_TEAM_IMAGES } from "@pages/how-to-use/how-to-use-many-vs-team/images/how-to-use-many-vs-team-images-zh-Hant"

@Component({
  selector: "app-how-to-use-many-vs-team-zh-hant",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-many-vs-team-zh-Hant.component.html"
})
export class HowToUseManyVsTeamZhHantComponent {
  protected readonly images = MANY_VS_TEAM_IMAGES
}
