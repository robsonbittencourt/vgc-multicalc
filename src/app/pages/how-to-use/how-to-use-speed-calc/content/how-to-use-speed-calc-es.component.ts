import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SPEED_CALC_IMAGES } from "@pages/how-to-use/how-to-use-speed-calc/images/how-to-use-speed-calc-images-es"

@Component({
  selector: "app-how-to-use-speed-calc-es",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-speed-calc-es.component.html"
})
export class HowToUseSpeedCalcEsComponent {
  protected readonly images = SPEED_CALC_IMAGES
}
