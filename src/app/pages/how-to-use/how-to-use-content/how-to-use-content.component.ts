import { NgComponentOutlet } from "@angular/common"
import { Component, computed, inject, input, linkedSignal, resource, Type } from "@angular/core"
import { Language } from "@data/i18n/localized-names"
import { LanguageStore } from "@store/language-store"

export type HowToUseContent = {
  en: Type<unknown>
  translations: Partial<Record<Exclude<Language, "en">, () => Promise<Type<unknown>>>>
}

@Component({
  selector: "app-how-to-use-content",
  imports: [NgComponentOutlet],
  template: `<ng-container *ngComponentOutlet="component()" />`
})
export class HowToUseContentComponent {
  content = input.required<HowToUseContent>()

  private language = inject(LanguageStore).language

  private loader = computed(() => {
    const language = this.language()

    return language === "en" ? undefined : this.content().translations[language]
  })

  private translated = resource({
    params: () => {
      const loader = this.loader()

      return loader ? { loader } : undefined
    },
    loader: ({ params }) => params.loader()
  })

  private loaded = computed(() => {
    if (!this.loader() || this.translated.status() === "error") return this.content().en

    return this.translated.hasValue() ? this.translated.value() : undefined
  })

  component = linkedSignal<Type<unknown> | undefined, Type<unknown> | null>({
    source: this.loaded,
    computation: (loaded, previous) => loaded ?? previous?.value ?? null
  })
}
