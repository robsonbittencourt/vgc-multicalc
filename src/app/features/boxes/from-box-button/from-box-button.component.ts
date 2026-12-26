import { NoopScrollStrategy } from "@angular/cdk/overlay"
import { Component, inject, output } from "@angular/core"
import { MatDialog } from "@angular/material/dialog"
import { MatIcon } from "@angular/material/icon"
import { BoxPickerComponent } from "@features/boxes/box-picker/box-picker.component"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { CalcStore } from "@store/calc-store"
import { CustomSet } from "@store/custom-set"

@Component({
  selector: "app-from-box-button",
  template: `
    <div class="action" (click)="pick()" data-cy="from-box">
      <mat-icon class="icon">bookmark</mat-icon>
      <label>{{ "From Box" | t }}</label>
    </div>
  `,
  styleUrl: "./from-box-button.component.scss",
  imports: [MatIcon, TranslatePipe]
})
export class FromBoxButtonComponent {
  private dialog = inject(MatDialog)
  private store = inject(CalcStore)

  picked = output<CustomSet>()

  pick() {
    const dialogRef = this.dialog.open<BoxPickerComponent, void, string>(BoxPickerComponent, {
      position: { top: "2em" },
      width: "80em",
      maxWidth: "95vw",
      autoFocus: "input",
      scrollStrategy: new NoopScrollStrategy()
    })

    dialogRef.afterClosed().subscribe(setId => {
      const set = this.store.customSetsState().find(set => set.id === setId)

      if (set) this.picked.emit(set)
    })
  }
}
