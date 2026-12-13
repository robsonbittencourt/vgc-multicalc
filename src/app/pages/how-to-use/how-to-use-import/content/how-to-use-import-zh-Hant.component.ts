import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { IMPORT_IMAGES } from "@pages/how-to-use/how-to-use-import/images/how-to-use-import-images-zh-Hant"

@Component({
  selector: "app-how-to-use-import-zh-hant",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-import-zh-Hant.component.html"
})
export class HowToUseImportZhHantComponent {
  protected readonly images = IMPORT_IMAGES
}
