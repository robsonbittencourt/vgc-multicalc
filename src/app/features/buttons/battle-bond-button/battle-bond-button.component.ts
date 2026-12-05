import { Component, computed, effect, HostBinding, inject, input } from "@angular/core"
import { MatTooltip } from "@angular/material/tooltip"
import { CalcStore } from "@store/calc-store"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-battle-bond-button",
  imports: [MatTooltip, TranslatePipe],
  templateUrl: "./battle-bond-button.component.html",
  styleUrl: "./battle-bond-button.component.scss"
})
export class BattleBondButtonComponent {
  pokemonId = input.required<string>()

  store = inject(CalcStore)

  pokemon = computed(() => this.store.findPokemonById(this.pokemonId()))
  visible = computed(() => this.pokemon().canHaveBattleBond)

  @HostBinding("style.display")
  hostDisplay = "none"

  constructor() {
    effect(() => {
      this.hostDisplay = this.visible() ? "block" : "none"
    })
  }

  toggleBattleBond(event: Event) {
    event.stopPropagation()
    this.store.toggleBattleBondActive(this.pokemonId())
  }
}
