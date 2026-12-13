import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { PROBABILITY_IMAGES } from "@pages/how-to-use/how-to-use-probability/images/how-to-use-probability-images-ja"

@Component({
  selector: "app-how-to-use-probability-ja",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-probability-ja.component.html"
})
export class HowToUseProbabilityJaComponent {
  protected readonly images = PROBABILITY_IMAGES
}
