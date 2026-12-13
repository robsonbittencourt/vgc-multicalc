import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SP_OPTIMIZER_IMAGES } from "@pages/how-to-use/how-to-use-sp-optimizer/images/how-to-use-sp-optimizer-images-fr"

@Component({
  selector: "app-how-to-use-sp-optimizer-fr",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-sp-optimizer-fr.component.html"
})
export class HowToUseSpOptimizerFrComponent {
  protected readonly images = SP_OPTIMIZER_IMAGES
}
