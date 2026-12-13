import { Component } from "@angular/core"
import { HowToUseFigureComponent } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"
import { EXPORT_IMAGES } from "@pages/how-to-use/how-to-use-export/images/how-to-use-export-images-ko"

@Component({
  selector: "app-how-to-use-export-ko",
  imports: [HowToUseFigureComponent],
  templateUrl: "./how-to-use-export-ko.component.html"
})
export class HowToUseExportKoComponent {
  protected readonly images = EXPORT_IMAGES
}
