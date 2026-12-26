import { isPlatformBrowser } from "@angular/common"
import { DOCUMENT, inject, Injectable, PLATFORM_ID } from "@angular/core"
import { SnackbarService } from "@app/services/snackbar.service"

const INSTALLED_ON_TOUCH_DEVICE = "(display-mode: standalone) and (pointer: coarse)"

@Injectable({ providedIn: "root" })
export class AppUpdateService {
  private platformId = inject(PLATFORM_ID)
  private document = inject(DOCUMENT)
  private snackbar = inject(SnackbarService)

  init() {
    if (!isPlatformBrowser(this.platformId)) return
    if (!window.matchMedia(INSTALLED_ON_TOUCH_DEVICE).matches) return

    this.document.addEventListener("visibilitychange", () => this.warnWhenOutdated())
    window.addEventListener("online", () => this.warnWhenOutdated())
  }

  private async warnWhenOutdated() {
    if (this.document.visibilityState !== "visible") return
    if (!(await this.isOutdated())) return

    this.snackbar.openWithAction("New version available", "Update", () => this.document.location.reload())
  }

  private async isOutdated(): Promise<boolean> {
    const script = this.document.querySelector<HTMLScriptElement>('script[src*="main-"]')

    if (!script) return false

    try {
      const response = await fetch("/ngsw.json", { cache: "no-store" })

      if (!response.ok) return false

      const published: { hashTable: Record<string, string> } = await response.json()

      return !(new URL(script.src).pathname in published.hashTable)
    } catch {
      return false
    }
  }
}
