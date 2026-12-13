import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { PROBABILITY_IMAGES } from "@pages/how-to-use/how-to-use-probability/images/how-to-use-probability-images-pt-BR"

@Component({
  selector: "app-how-to-use-probability-pt-br",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-probability-pt-BR.component.html"
})
export class HowToUseProbabilityPtBrComponent {
  protected readonly images = PROBABILITY_IMAGES
}
