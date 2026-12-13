import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SP_OPTIMIZER_IMAGES } from "@pages/how-to-use/how-to-use-sp-optimizer/images/how-to-use-sp-optimizer-images-ja"

@Component({
  selector: "app-how-to-use-sp-optimizer-ja",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-sp-optimizer-ja.component.html"
})
export class HowToUseSpOptimizerJaComponent {
  protected readonly images = SP_OPTIMIZER_IMAGES
}
