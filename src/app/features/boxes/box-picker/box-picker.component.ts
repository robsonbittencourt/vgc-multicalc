import { Component, inject } from "@angular/core"
import { MatDialogRef } from "@angular/material/dialog"
import { BoxesService } from "@features/boxes/boxes.service"
import { PokemonBoxesComponent } from "@features/boxes/pokemon-boxes/pokemon-boxes.component"

@Component({
  selector: "app-box-picker",
  template: `<app-pokemon-boxes [picking]="true" (picked)="dialogRef.close($event)" />`,
  imports: [PokemonBoxesComponent],
  providers: [BoxesService]
})
export class BoxPickerComponent {
  dialogRef = inject<MatDialogRef<BoxPickerComponent, string>>(MatDialogRef)
}
