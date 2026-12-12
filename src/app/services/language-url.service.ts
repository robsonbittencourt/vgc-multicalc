import { Location } from "@angular/common"
import { computed, inject, Injectable } from "@angular/core"
import { toSignal } from "@angular/core/rxjs-interop"
import { NavigationEnd, Router } from "@angular/router"
import { filter, map } from "rxjs"
import { hasLanguagePath, languagePath, splitLanguagePath } from "@app/i18n/language-path"
import { Language } from "@data/i18n/localized-names"
import { LanguageStore } from "@store/language-store"

@Injectable({ providedIn: "root" })
export class LanguageUrlService {
  private router = inject(Router)
  private location = inject(Location)
  private languageStore = inject(LanguageStore)

  private url = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(event => event.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  )

  private current = computed(() => splitLanguagePath(this.url()))

  readonly urlLanguage = computed(() => this.current().language)

  link(path: string): string {
    return languagePath(path, this.languageStore.language())
  }

  href(language: Language): string | null {
    const { path } = this.current()

    if (!hasLanguagePath(path)) return null

    return this.location.prepareExternalUrl(languagePath(path, language))
  }

  async changeLanguage(language: Language) {
    await this.languageStore.updateLanguage(language)

    const { path } = splitLanguagePath(this.router.url)

    if (this.languageStore.language() !== language || !hasLanguagePath(path)) return

    await this.router.navigateByUrl(languagePath(path, language), { replaceUrl: true, state: this.location.getState() as Record<string, unknown> })
  }
}
