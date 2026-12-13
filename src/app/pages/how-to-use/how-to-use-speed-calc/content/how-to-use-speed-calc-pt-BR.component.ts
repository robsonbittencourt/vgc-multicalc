import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SPEED_CALC_IMAGES } from "@pages/how-to-use/how-to-use-speed-calc/images/how-to-use-speed-calc-images-pt-BR"

@Component({
  selector: "app-how-to-use-speed-calc-pt-br",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-speed-calc-pt-BR.component.html"
})
export class HowToUseSpeedCalcPtBrComponent {
  protected readonly images = SPEED_CALC_IMAGES
}
