import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { MANY_VS_TEAM_IMAGES } from "@pages/how-to-use/how-to-use-many-vs-team/images/how-to-use-many-vs-team-images-pt-BR"

@Component({
  selector: "app-how-to-use-many-vs-team-pt-br",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-many-vs-team-pt-BR.component.html"
})
export class HowToUseManyVsTeamPtBrComponent {
  protected readonly images = MANY_VS_TEAM_IMAGES
}
