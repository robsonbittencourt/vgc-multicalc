import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SIMPLE_CALC_IMAGES } from "@pages/how-to-use/how-to-use-simple-calc/images/how-to-use-simple-calc-images-zh-Hans"

@Component({
  selector: "app-how-to-use-simple-calc-zh-hans",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-simple-calc-zh-Hans.component.html"
})
export class HowToUseSimpleCalcZhHansComponent {
  protected readonly images = SIMPLE_CALC_IMAGES
}
