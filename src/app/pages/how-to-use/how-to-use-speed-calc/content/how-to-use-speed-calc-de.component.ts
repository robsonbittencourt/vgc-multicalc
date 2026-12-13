import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SPEED_CALC_IMAGES } from "@pages/how-to-use/how-to-use-speed-calc/images/how-to-use-speed-calc-images-de"

@Component({
  selector: "app-how-to-use-speed-calc-de",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-speed-calc-de.component.html"
})
export class HowToUseSpeedCalcDeComponent {
  protected readonly images = SPEED_CALC_IMAGES
}
