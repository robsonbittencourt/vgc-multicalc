import { Component, computed, inject, input } from "@angular/core"
import { MatIcon } from "@angular/material/icon"
import { MatMenu, MatMenuItem, MatMenuTrigger } from "@angular/material/menu"
import { BOX_SIZE, BoxesService } from "@features/boxes/boxes.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { CalcStore } from "@store/calc-store"
import { setsMatch } from "@store/utils/sets-match"

@Component({
  selector: "app-copy-to-box-button",
  templateUrl: "./copy-to-box-button.component.html",
  styleUrl: "./copy-to-box-button.component.scss",
  imports: [MatIcon, MatMenu, MatMenuItem, MatMenuTrigger, TranslatePipe]
})
export class CopyToBoxButtonComponent {
  boxes = inject(BoxesService)
  private store = inject(CalcStore)

  readonly boxSize = BOX_SIZE

  pokemonId = input.required<string>()

  savedSet = computed(() => {
    const pokemon = this.store.findPokemonStateById(this.pokemonId())
    const set =
      pokemon &&
      this.store
        .customSetsByPokemon()
        .get(pokemon.name)
        ?.find(set => setsMatch(set.state, pokemon))

    return set && { name: set.setName, box: this.boxes.boxNameOf(set.id) }
  })
}
