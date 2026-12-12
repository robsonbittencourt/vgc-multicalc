import { Location, NgClass, TitleCasePipe } from "@angular/common"
import { Component, computed, effect, inject, input, OnDestroy, signal } from "@angular/core"
import { Router, RouterLink } from "@angular/router"
import { MatIconButton } from "@angular/material/button"
import { MatDivider } from "@angular/material/divider"
import { MatIcon } from "@angular/material/icon"
import { CalcStore } from "@store/calc-store"
import { LANGUAGE_OPTIONS, LanguageStore } from "@store/language-store"
import { MenuStore } from "@store/menu-store"
import { Language } from "@data/i18n/localized-names"
import { buildSharedUserData } from "@store/utils/user-data-mapper"
import { LanguageUrlService } from "@app/services/language-url.service"
import { SnackbarService } from "@app/services/snackbar.service"
import { Color, Theme, ThemeService } from "@app/services/theme.service"
import { uuid } from "@multicalc/utils"
import { FEATURES } from "@configuration/feature-flags"
import { PwaInstallService } from "@app/services/pwa-install.service"
import { ModeSelectorComponent } from "@shared/mode-selector/mode-selector.component"
import { HeaderVisibilityService } from "@app/services/header-visibility.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-header-mobile",
  templateUrl: "./header-mobile.component.html",
  styleUrls: ["./header-mobile.component.scss"],
  imports: [NgClass, MatIconButton, MatIcon, MatDivider, TitleCasePipe, ModeSelectorComponent, RouterLink, TranslatePipe]
})
export class HeaderMobileComponent implements OnDestroy {
  store = inject(CalcStore)
  features = FEATURES
  menuStore = inject(MenuStore)
  themeService = inject(ThemeService)
  languageStore = inject(LanguageStore)
  languageUrl = inject(LanguageUrlService)
  languageOptions = LANGUAGE_OPTIONS
  pwaInstall = inject(PwaInstallService)
  headerVisibility = inject(HeaderVisibilityService)
  private snackBar = inject(SnackbarService)
  private router = inject(Router)
  private location = inject(Location)

  showModeSelector = input(true)
  menuOpen = signal(false)
  pressedItemId = signal<string | null>(null)

  hasFooter = computed(() => this.menuStore.oneVsManyActivated() || this.menuStore.manyVsOneActivated() || this.menuStore.probabilityCalcActivated() || this.menuStore.typeCalcActivated())

  constructor() {
    effect(() => {
      if (typeof document === "undefined") return

      if (this.menuOpen()) {
        document.body.classList.add("menu-open")
      } else {
        document.body.classList.remove("menu-open")
      }
    })
  }

  ngOnDestroy() {
    if (typeof document === "undefined") return

    document.body.classList.remove("menu-open")
  }

  toggleMenu() {
    this.menuOpen.set(!this.menuOpen())
  }

  closeMenu() {
    this.menuOpen.set(false)
  }

  pageLink(path: string): string {
    return this.location.prepareExternalUrl(this.languageUrl.link(`/${path}`))
  }

  openInApp(click: MouseEvent): boolean {
    if (click.ctrlKey || click.metaKey || click.shiftKey || click.button !== 0) return false

    click.preventDefault()

    return true
  }

  private updateMenuWithFeedback(itemId: string, action: () => void, shouldCloseMenu = true) {
    this.pressedItemId.set(itemId)

    setTimeout(() => {
      action()
      if (shouldCloseMenu) {
        this.closeMenu()
      }
      this.pressedItemId.set(null)
    }, 0)
  }

  enableOneVsOne() {
    this.updateMenuWithFeedback("1v1", () => {
      this.switchScreen("one-vs-one")
      this.store.updateSecondAttacker("")
    })
  }

  private switchScreen(path: string) {
    this.router.navigate([this.languageUrl.link(path)], { replaceUrl: true })
  }

  enableOneVsMany() {
    this.updateMenuWithFeedback("1vMany", () => this.switchScreen("team-vs-many"))
  }

  enableManyVsOne() {
    this.updateMenuWithFeedback("Manyv1", () => {
      this.switchScreen("many-vs-team")
      this.store.updateSecondAttacker("")
    })
  }

  enableSpeedCalc() {
    this.updateMenuWithFeedback("speed", () => this.switchScreen("speed-calc"))
  }

  enableProbabilityCalc() {
    this.updateMenuWithFeedback("probability", () => this.switchScreen("probability-calc"))
  }

  enableTypeCalc() {
    this.updateMenuWithFeedback("type", () => this.switchScreen("type-calc"))
  }

  enableTeams() {
    this.updateMenuWithFeedback("teams", () => this.switchScreen("teams"))
  }

  enableHowToUse() {
    this.updateMenuWithFeedback("howToUse", () => this.router.navigate([this.languageUrl.link("how-to-use")]))
  }

  enableFeedback() {
    this.updateMenuWithFeedback("feedback", () => this.router.navigate([this.languageUrl.link("feedback")]))
  }

  enableCreatePaste() {
    this.updateMenuWithFeedback("createPaste", () => this.router.navigate([this.languageUrl.link("paste")]))
  }

  enableTeamList() {
    this.updateMenuWithFeedback("teamList", () => this.router.navigate([this.languageUrl.link("team-list")]))
  }

  setTheme(themeName: Theme) {
    this.updateMenuWithFeedback(`theme-${themeName}`, () => this.themeService.setTheme(themeName), false)
  }

  setColor(colorName: Color) {
    this.updateMenuWithFeedback(`color-${colorName}`, () => this.themeService.setColor(colorName), false)
  }

  setLanguage(language: Language) {
    this.updateMenuWithFeedback(`language-${language}`, () => this.languageUrl.changeLanguage(language), false)
  }

  async shareCalcs() {
    const id = uuid()
    const userData = buildSharedUserData(this.store.buildUserData(), this.store.useSpsMode(), this.store.customSetsState())
    fetch(`https://l7enx1vgm7.execute-api.us-east-1.amazonaws.com/v1/vgc-multi-calc/${id}`, {
      method: "PUT",
      body: JSON.stringify(userData)
    })
    const link = `https://vgcmulticalc.com/data/${id}`

    if (navigator.share) {
      try {
        await navigator.share({ title: "VGC Multi Calc", url: link })
        return
      } catch (_) {
        // share cancelled or failed, fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(link)
      this.snackBar.open("Link copied to clipboard!")
    } catch {
      this.snackBar.open(link)
    }
  }
}
