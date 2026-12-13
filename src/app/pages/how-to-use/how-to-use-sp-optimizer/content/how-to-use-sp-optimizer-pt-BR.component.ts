import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SP_OPTIMIZER_IMAGES } from "@pages/how-to-use/how-to-use-sp-optimizer/images/how-to-use-sp-optimizer-images-pt-BR"

@Component({
  selector: "app-how-to-use-sp-optimizer-pt-br",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-sp-optimizer-pt-BR.component.html"
})
export class HowToUseSpOptimizerPtBrComponent {
  protected readonly images = SP_OPTIMIZER_IMAGES
}
