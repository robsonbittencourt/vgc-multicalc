import { Component, computed, inject, input, output } from "@angular/core"
import { MatChipListbox, MatChipOption } from "@angular/material/chips"
import { MatIcon } from "@angular/material/icon"
import { CalcStore } from "@store/calc-store"
import { MultiHitComboBoxComponent } from "@features/pokemon-build/multi-hit-combo-box/multi-hit-combo-box.component"
import { MobileTableOverlayService } from "@features/pokemon-build/tables/mobile-table-overlay/mobile-table-overlay.service"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-pokemon-moves-mobile",
  templateUrl: "./pokemon-moves-mobile.component.html",
  styleUrl: "./pokemon-moves-mobile.component.scss",
  host: { "[class.sticky]": "sticky()", "[class.stuck]": "stuck()" },
  imports: [MatChipListbox, MatChipOption, MatIcon, MultiHitComboBoxComponent, LocalizeNamePipe, TranslatePipe]
})
export class PokemonMovesMobileComponent {
  pokemonId = input.required<string>()
  showEdit = input<boolean>(true)
  showHits = input<boolean>(true)
  editingMoves = input<boolean>(false)
  sticky = input<boolean>(false)
  stuck = input<boolean>(false)

  editMovesRequested = output()
  closeMovesRequested = output()

  store = inject(CalcStore)
  overlay = inject(MobileTableOverlayService, { optional: true })

  pokemon = computed(() => this.store.findPokemonById(this.pokemonId()))

  showComboBox = computed(() => this.showHits() && !this.editingMoves() && !(this.sticky() && this.stuck()))

  activateMove(position: number) {
    this.store.activateMoveByPosition(this.pokemonId(), position)
    this.overlay?.setFilter("")
  }
}
