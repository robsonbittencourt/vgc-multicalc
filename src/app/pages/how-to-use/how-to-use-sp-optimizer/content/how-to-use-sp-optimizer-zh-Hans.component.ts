import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SP_OPTIMIZER_IMAGES } from "@pages/how-to-use/how-to-use-sp-optimizer/images/how-to-use-sp-optimizer-images-zh-Hans"

@Component({
  selector: "app-how-to-use-sp-optimizer-zh-hans",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-sp-optimizer-zh-Hans.component.html"
})
export class HowToUseSpOptimizerZhHansComponent {
  protected readonly images = SP_OPTIMIZER_IMAGES
}
