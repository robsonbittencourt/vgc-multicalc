import { NgClass, TitleCasePipe } from "@angular/common"
import { Component, inject, input, signal } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { MatIcon } from "@angular/material/icon"
import { RouterLink } from "@angular/router"
import { CopyButtonComponent } from "@shared/copy-button/copy-button.component"
import { ModeSelectorComponent } from "@shared/mode-selector/mode-selector.component"
import { CalcStore } from "@store/calc-store"
import { MenuStore } from "@store/menu-store"
import { LANGUAGE_OPTIONS, LanguageStore } from "@store/language-store"
import { buildSharedUserData } from "@store/utils/user-data-mapper"
import { LanguageUrlService } from "@app/services/language-url.service"
import { SnackbarService } from "@app/services/snackbar.service"
import { ThemeService } from "@app/services/theme.service"
import { Router } from "@angular/router"
import { uuid } from "@multicalc/utils"
import { FEATURES } from "@configuration/feature-flags"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
  host: {
    "(document:keydown.escape)": "closeMenu()"
  },
  imports: [NgClass, MatIcon, MatButton, TitleCasePipe, CopyButtonComponent, RouterLink, ModeSelectorComponent, TranslatePipe]
})
export class HeaderComponent {
  showModeSelector = input(true)

  store = inject(CalcStore)
  features = FEATURES
  menuStore = inject(MenuStore)
  themeService = inject(ThemeService)
  languageStore = inject(LanguageStore)
  languageUrl = inject(LanguageUrlService)
  languageOptions = LANGUAGE_OPTIONS
  private snackBar = inject(SnackbarService)
  private router = inject(Router)

  userDataLink: string

  menuOpen = signal(false)

  openMenu() {
    this.menuOpen.set(true)
  }

  closeMenu() {
    this.menuOpen.set(false)
  }

  uploadData() {
    const id = uuid()
    const userData = buildSharedUserData(this.store.buildUserData(), this.store.useSpsMode(), this.store.customSetsState())
    fetch(`https://l7enx1vgm7.execute-api.us-east-1.amazonaws.com/v1/vgc-multi-calc/${id}`, {
      method: "PUT",
      body: JSON.stringify(userData)
    })
    this.userDataLink = `https://vgcmulticalc.com/data/${id}`
    this.snackBar.open("Your calc link has been created!")
  }

  copyUserDataLink() {
    navigator.clipboard.writeText(this.userDataLink)
  }

  onOneVsOneClick() {
    this.store.updateSecondAttacker("")
  }

  onManyVsTeamClick() {
    this.store.updateSecondAttacker("")
  }

  openCreatePaste() {
    this.closeMenu()
    this.router.navigate([this.languageUrl.link("paste")])
  }

  openTeamList() {
    this.closeMenu()
    this.router.navigate([this.languageUrl.link("team-list")])
  }

  enableHowToUse() {
    this.closeMenu()
    this.router.navigate([this.languageUrl.link("how-to-use")])
  }

  openFeedback() {
    this.closeMenu()
    this.router.navigate([this.languageUrl.link("feedback")])
  }
}
