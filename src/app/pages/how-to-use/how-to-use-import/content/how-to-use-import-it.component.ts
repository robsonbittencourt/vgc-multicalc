import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { IMPORT_IMAGES } from "@pages/how-to-use/how-to-use-import/images/how-to-use-import-images-it"

@Component({
  selector: "app-how-to-use-import-it",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-import-it.component.html"
})
export class HowToUseImportItComponent {
  protected readonly images = IMPORT_IMAGES
}
