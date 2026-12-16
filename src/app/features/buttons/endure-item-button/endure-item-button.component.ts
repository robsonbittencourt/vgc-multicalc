import { Component, computed, inject, input } from "@angular/core"
import { MatTooltip } from "@angular/material/tooltip"
import { getItemData } from "@data/item-data"
import { CalcStore } from "@store/calc-store"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-endure-item-button",
  imports: [MatTooltip, LocalizeNamePipe, TranslatePipe],
  templateUrl: "./endure-item-button.component.html",
  styleUrl: "./endure-item-button.component.scss"
})
export class EndureItemButtonComponent {
  pokemonId = input.required<string>()

  store = inject(CalcStore)

  pokemon = computed(() => this.store.findPokemonById(this.pokemonId()))

  sprite = computed(() => getItemData(this.pokemon().item)?.sprite)

  toggle(event: Event) {
    event.stopPropagation()
    this.store.itemOn(this.pokemonId(), !this.pokemon().itemOn)
  }
}
