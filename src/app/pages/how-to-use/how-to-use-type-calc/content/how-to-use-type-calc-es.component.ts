import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { TYPE_CALC_IMAGES } from "@pages/how-to-use/how-to-use-type-calc/images/how-to-use-type-calc-images-es"

@Component({
  selector: "app-how-to-use-type-calc-es",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-type-calc-es.component.html"
})
export class HowToUseTypeCalcEsComponent {
  protected readonly images = TYPE_CALC_IMAGES
}
