import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { IMPORT_IMAGES } from "@pages/how-to-use/how-to-use-import/images/how-to-use-import-images-pt-BR"

@Component({
  selector: "app-how-to-use-import-pt-br",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-import-pt-BR.component.html"
})
export class HowToUseImportPtBrComponent {
  protected readonly images = IMPORT_IMAGES
}
