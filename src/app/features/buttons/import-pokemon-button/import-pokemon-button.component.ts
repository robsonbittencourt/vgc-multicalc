import { NoopScrollStrategy } from "@angular/cdk/overlay"
import { Component, inject, input, output } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { MatDialog, MatDialogRef } from "@angular/material/dialog"
import { MatIcon } from "@angular/material/icon"
import { ImportModalComponent } from "@features/modals/import-modal/import-modal.component"
import { importWarningMessage, validateImport } from "@store/user-data/import-validation"
import { Pokemon } from "@multicalc/model"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { BackNavigationService } from "@app/services/back-navigation.service"
import { SnackbarService } from "@app/services/snackbar.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-import-pokemon-button",
  templateUrl: "./import-pokemon-button.component.html",
  styleUrls: ["./import-pokemon-button.component.scss"],
  imports: [MatButton, MatIcon, TranslatePipe]
})
export class ImportPokemonButtonComponent {
  singlePokemon = input(true)
  useIconStyle = input(false)
  show = input(true)
  hidden = input(false)

  pokemonImportedEvent = output<Pokemon | Pokemon[]>()
  teamNameImportedEvent = output<string>()

  private dialog = inject(MatDialog)
  private snackBar = inject(SnackbarService)
  private deviceDetector = inject(DeviceDetectorService)
  private backNavigation = inject(BackNavigationService)

  importPokemon() {
    const isDesktop = this.deviceDetector.isDesktop()
    const layout = isDesktop ? { position: { top: "2em" }, maxWidth: "95vw" } : { width: "100vw", maxWidth: "100vw", height: "100dvh", closeOnNavigation: false, panelClass: "import-overlay" }

    const dialogRef = this.dialog.open(ImportModalComponent, {
      data: { placeholder: "Pokémon build in text format", acceptsImage: !this.singlePokemon() },
      ...layout,
      autoFocus: isDesktop && this.singlePokemon() ? "textarea" : false,
      scrollStrategy: new NoopScrollStrategy()
    })

    if (!isDesktop) this.closeOnBack(dialogRef)

    dialogRef.afterClosed().subscribe(result => {
      if (!result?.pokemon) return

      this.handleImport(result.name, result.pokemon)
    })
  }

  private closeOnBack(dialogRef: MatDialogRef<ImportModalComponent>) {
    let closedByHistory = false

    this.backNavigation.push({
      kind: "overlay",
      close: () => {
        closedByHistory = true
        dialogRef.close()
      }
    })

    dialogRef.afterClosed().subscribe(() => {
      if (!closedByHistory) this.backNavigation.pop()
    })
  }

  private handleImport(teamName: string, parsedList: Pokemon[]) {
    const result = validateImport(parsedList)
    const finalList = result.pokemon

    if (finalList.length === 0) {
      this.snackBar.open("No Pokémon to import")
      return
    }

    this.snackBar.open(importWarningMessage(result) ?? "Pokémon imported")

    const output = this.singlePokemon() ? finalList[0] : finalList

    if (teamName) {
      this.teamNameImportedEvent.emit(teamName)
    }

    this.pokemonImportedEvent.emit(output)
  }
}
