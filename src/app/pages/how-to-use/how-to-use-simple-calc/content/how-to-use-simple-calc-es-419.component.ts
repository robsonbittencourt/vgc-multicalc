import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SIMPLE_CALC_IMAGES } from "@pages/how-to-use/how-to-use-simple-calc/images/how-to-use-simple-calc-images-es-419"

@Component({
  selector: "app-how-to-use-simple-calc-es-419",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-simple-calc-es-419.component.html"
})
export class HowToUseSimpleCalcEs419Component {
  protected readonly images = SIMPLE_CALC_IMAGES
}
