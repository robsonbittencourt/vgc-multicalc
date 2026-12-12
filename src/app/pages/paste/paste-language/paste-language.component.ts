import { Component, inject } from "@angular/core"
import { InputSelectComponent } from "@shared/input-select/input-select.component"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { Language } from "@data/i18n/localized-names"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { LanguageUrlService } from "@app/services/language-url.service"
import { LANGUAGE_OPTIONS, LanguageStore } from "@store/language-store"

@Component({
  selector: "app-paste-language",
  templateUrl: "./paste-language.component.html",
  styleUrl: "./paste-language.component.scss",
  imports: [InputSelectComponent, TranslatePipe]
})
export class PasteLanguageComponent {
  private languageStore = inject(LanguageStore)
  private languageUrl = inject(LanguageUrlService)
  private deviceDetector = inject(DeviceDetectorService)

  readonly options = LANGUAGE_OPTIONS
  readonly selectOptions = LANGUAGE_OPTIONS.map(({ label, value }) => ({ key: label, value }))
  readonly language = this.languageStore.language

  isDesktop(): boolean {
    return this.deviceDetector.isDesktop()
  }

  select(language: string) {
    this.languageUrl.changeLanguage(language as Language)
  }
}
