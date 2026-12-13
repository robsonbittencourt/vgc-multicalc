import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { SIMPLE_CALC_IMAGES } from "@pages/how-to-use/how-to-use-simple-calc/images/how-to-use-simple-calc-images-fr"

@Component({
  selector: "app-how-to-use-simple-calc-fr",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-simple-calc-fr.component.html"
})
export class HowToUseSimpleCalcFrComponent {
  protected readonly images = SIMPLE_CALC_IMAGES
}
