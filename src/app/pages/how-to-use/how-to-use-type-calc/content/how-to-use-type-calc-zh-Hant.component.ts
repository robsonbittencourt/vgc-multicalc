import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { TYPE_CALC_IMAGES } from "@pages/how-to-use/how-to-use-type-calc/images/how-to-use-type-calc-images-zh-Hant"

@Component({
  selector: "app-how-to-use-type-calc-zh-hant",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-type-calc-zh-Hant.component.html"
})
export class HowToUseTypeCalcZhHantComponent {
  protected readonly images = TYPE_CALC_IMAGES
}
