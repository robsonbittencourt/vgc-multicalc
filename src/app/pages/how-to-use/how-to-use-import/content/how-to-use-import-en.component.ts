import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { IMPORT_IMAGES } from "@pages/how-to-use/how-to-use-import/images/how-to-use-import-images-en"

@Component({
  selector: "app-how-to-use-import-en",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-import-en.component.html"
})
export class HowToUseImportEnComponent {
  protected readonly images = IMPORT_IMAGES
}
