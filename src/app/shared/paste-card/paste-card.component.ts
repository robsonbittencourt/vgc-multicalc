import { Component, computed, inject, input, signal } from "@angular/core"
import { PokemonSpriteComponent } from "@features/pokemon-sprite/pokemon-sprite.component"
import { PasteCard, spreadText } from "@shared/paste-card/paste-card"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { LanguageStore } from "@store/language-store"
import { translateTo } from "@app/i18n/ui-text"

@Component({
  selector: "app-paste-card",
  templateUrl: "./paste-card.component.html",
  styleUrl: "./paste-card.component.scss",
  imports: [PokemonSpriteComponent, LocalizeNamePipe, TranslatePipe]
})
export class PasteCardComponent {
  data = input.required<PasteCard>()
  showTera = input(false)

  private languageStore = inject(LanguageStore)

  megaShown = signal(false)
  spreadLine = computed(() => spreadText(this.data().spread, translateTo(this.languageStore.language())))

  toggleMega() {
    this.megaShown.set(!this.megaShown())
  }
}
