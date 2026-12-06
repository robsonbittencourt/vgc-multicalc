import { Component, computed, inject, input } from "@angular/core"
import { MatIcon } from "@angular/material/icon"
import { CalcStore } from "@store/calc-store"
import { LanguageStore } from "@store/language-store"
import { ExportPokeService } from "@store/user-data/export-poke.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { localizedName } from "@data/i18n/localized-names"

@Component({
  selector: "app-export-pokemon-button",
  templateUrl: "./export-pokemon-button.component.html",
  styleUrls: ["./export-pokemon-button.component.scss"],
  imports: [MatIcon, TranslatePipe]
})
export class ExportPokemonButtonComponent {
  pokemonId = input.required<string>()
  show = input(true)
  hidden = input(false)

  store = inject(CalcStore)

  pokemon = computed(() => this.store.findPokemonById(this.pokemonId()))

  private exportPokeService = inject(ExportPokeService)
  private languageStore = inject(LanguageStore)

  exportPokemon() {
    this.exportPokeService.export(localizedName("pokemon", this.pokemon().name, this.languageStore.language()), this.pokemon(), this.store.useSpsMode())
  }
}
