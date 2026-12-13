import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { MANY_VS_TEAM_IMAGES } from "@pages/how-to-use/how-to-use-many-vs-team/images/how-to-use-many-vs-team-images-es-419"

@Component({
  selector: "app-how-to-use-many-vs-team-es-419",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-many-vs-team-es-419.component.html"
})
export class HowToUseManyVsTeamEs419Component {
  protected readonly images = MANY_VS_TEAM_IMAGES
}
