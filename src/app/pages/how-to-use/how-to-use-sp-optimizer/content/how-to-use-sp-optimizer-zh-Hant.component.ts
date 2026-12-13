import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SP_OPTIMIZER_IMAGES } from "@pages/how-to-use/how-to-use-sp-optimizer/images/how-to-use-sp-optimizer-images-zh-Hant"

@Component({
  selector: "app-how-to-use-sp-optimizer-zh-hant",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-sp-optimizer-zh-Hant.component.html"
})
export class HowToUseSpOptimizerZhHantComponent {
  protected readonly images = SP_OPTIMIZER_IMAGES
}
