import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { PROBABILITY_IMAGES } from "@pages/how-to-use/how-to-use-probability/images/how-to-use-probability-images-de"

@Component({
  selector: "app-how-to-use-probability-de",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-probability-de.component.html"
})
export class HowToUseProbabilityDeComponent {
  protected readonly images = PROBABILITY_IMAGES
}
