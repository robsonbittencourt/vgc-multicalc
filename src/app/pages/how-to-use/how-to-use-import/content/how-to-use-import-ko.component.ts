import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { IMPORT_IMAGES } from "@pages/how-to-use/how-to-use-import/images/how-to-use-import-images-ko"

@Component({
  selector: "app-how-to-use-import-ko",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-import-ko.component.html"
})
export class HowToUseImportKoComponent {
  protected readonly images = IMPORT_IMAGES
}
