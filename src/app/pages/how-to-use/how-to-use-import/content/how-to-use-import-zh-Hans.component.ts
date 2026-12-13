import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { IMPORT_IMAGES } from "@pages/how-to-use/how-to-use-import/images/how-to-use-import-images-zh-Hans"

@Component({
  selector: "app-how-to-use-import-zh-hans",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-import-zh-Hans.component.html"
})
export class HowToUseImportZhHansComponent {
  protected readonly images = IMPORT_IMAGES
}
