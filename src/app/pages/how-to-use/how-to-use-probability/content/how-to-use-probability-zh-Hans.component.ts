import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { PROBABILITY_IMAGES } from "@pages/how-to-use/how-to-use-probability/images/how-to-use-probability-images-zh-Hans"

@Component({
  selector: "app-how-to-use-probability-zh-hans",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-probability-zh-Hans.component.html"
})
export class HowToUseProbabilityZhHansComponent {
  protected readonly images = PROBABILITY_IMAGES
}
