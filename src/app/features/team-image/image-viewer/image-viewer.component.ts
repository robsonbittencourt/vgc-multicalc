import { Component, inject } from "@angular/core"
import { MAT_DIALOG_DATA, MatDialogClose } from "@angular/material/dialog"
import { CloseTableButtonComponent } from "@shared/close-table-button/close-table-button.component"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-image-viewer",
  templateUrl: "./image-viewer.component.html",
  styleUrl: "./image-viewer.component.scss",
  imports: [MatDialogClose, CloseTableButtonComponent, TranslatePipe]
})
export class ImageViewerComponent {
  readonly image: string = inject(MAT_DIALOG_DATA)
}
