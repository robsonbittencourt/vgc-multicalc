import { inject } from "@angular/core"
import { CanActivateChildFn, CanActivateFn, RedirectCommand, Router } from "@angular/router"
import { hasLanguagePath, languagePath, splitLanguagePath } from "@app/i18n/language-path"
import { LanguageStore } from "@store/language-store"

export const languageGuard: CanActivateFn = async (route, state) => {
  const languageStore = inject(LanguageStore)
  const redirect = redirectToChosenLanguage(state.url)

  if (redirect) return redirect

  await languageStore.updateLanguage(route.data["language"])

  return true
}

export const rootLanguageGuard: CanActivateChildFn = (_route, state) => redirectToChosenLanguage(state.url) ?? true

function redirectToChosenLanguage(url: string): RedirectCommand | null {
  const chosenLanguage = inject(LanguageStore).language()
  const router = inject(Router)
  const navigation = router.getCurrentNavigation()
  const { language, path } = splitLanguagePath(url)

  if (navigation?.trigger !== "popstate" || chosenLanguage === language || !hasLanguagePath(path)) return null

  return new RedirectCommand(router.parseUrl(languagePath(path, chosenLanguage)), { state: navigation.extras.state })
}
