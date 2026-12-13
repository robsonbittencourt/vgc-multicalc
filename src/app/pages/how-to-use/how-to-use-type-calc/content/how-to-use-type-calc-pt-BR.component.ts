import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { TYPE_CALC_IMAGES } from "@pages/how-to-use/how-to-use-type-calc/images/how-to-use-type-calc-images-pt-BR"

@Component({
  selector: "app-how-to-use-type-calc-pt-br",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-type-calc-pt-BR.component.html"
})
export class HowToUseTypeCalcPtBrComponent {
  protected readonly images = TYPE_CALC_IMAGES
}
