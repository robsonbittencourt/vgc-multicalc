import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { EXPORT_IMAGES } from "@pages/how-to-use/how-to-use-export/images/how-to-use-export-images-pt-BR"

@Component({
  selector: "app-how-to-use-export-pt-br",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-export-pt-BR.component.html"
})
export class HowToUseExportPtBrComponent {
  protected readonly images = EXPORT_IMAGES
}
