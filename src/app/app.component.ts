import { afterNextRender, Component, computed, inject, linkedSignal, OnInit, signal } from "@angular/core"
import { toSignal } from "@angular/core/rxjs-interop"
import { NavigationEnd, Router, RouterOutlet } from "@angular/router"
import { MatIconRegistry } from "@angular/material/icon"
import { DomSanitizer } from "@angular/platform-browser"
import { AnnouncementPopupComponent } from "@shared/announcement-popup/announcement-popup.component"
import { FeedbackReplyPopupComponent } from "@shared/feedback-reply-popup/feedback-reply-popup.component"
import { splitLanguagePath } from "@app/i18n/language-path"
import { AppUpdateService } from "@app/services/app-update.service"
import { ChunkErrorRecoveryService } from "@app/services/chunk-error-recovery.service"
import { FeedbackReplyService } from "@app/services/feedback-reply.service"
import { ThemeService } from "@app/services/theme.service"
import { filter, map, take } from "rxjs"
import { TranslatePipe } from "@shared/localize/translate.pipe"

type AppPopup = "announcement" | "feedback"

type PopupCandidates = Record<AppPopup, boolean>

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
  imports: [RouterOutlet, AnnouncementPopupComponent, FeedbackReplyPopupComponent, TranslatePipe]
})
export class AppComponent implements OnInit {
  private appUpdateService = inject(AppUpdateService)
  private chunkErrorRecoveryService = inject(ChunkErrorRecoveryService)
  private feedbackReplyService = inject(FeedbackReplyService)
  private themeService = inject(ThemeService)
  private router = inject(Router)

  appReady = signal(false)
  announcementPending = signal(false)

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(event => event.urlAfterRedirects)
    ),
    { initialValue: "" }
  )

  private popupCandidates = computed<PopupCandidates>(() => ({
    feedback: this.appReady() && this.feedbackReplyService.replies().length > 0,
    announcement: this.appReady() && this.feedbackReplyService.checked() && this.announcementPending() && !isPastePath(this.currentUrl())
  }))

  openPopup = linkedSignal<PopupCandidates, AppPopup | null>({
    source: this.popupCandidates,
    computation: (candidates, previous) => nextPopup(candidates, previous?.value ?? null)
  })

  constructor() {
    const iconRegistry = inject(MatIconRegistry)
    const sanitizer = inject(DomSanitizer)
    iconRegistry.addSvgIcon("pokeball", sanitizer.bypassSecurityTrustResourceUrl("assets/icons/pokeball.svg"))

    afterNextRender(() => {
      document.getElementById("app-splash")?.remove()
    })

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        take(1)
      )
      .subscribe(() => {
        this.chunkErrorRecoveryService.markRecovered()

        if (this.themeService.applied()) this.appReady.set(true)
      })
  }

  ngOnInit() {
    this.appUpdateService.init()
    this.chunkErrorRecoveryService.init()
    this.feedbackReplyService.check()
  }
}

function nextPopup(candidates: PopupCandidates, open: AppPopup | null): AppPopup | null {
  if (open && candidates[open]) return open
  if (candidates.feedback) return "feedback"
  if (candidates.announcement) return "announcement"

  return null
}

function isPastePath(url: string): boolean {
  const path = splitLanguagePath(url).path.split(/[?#]/)[0]

  return path === "/paste" || path.startsWith("/paste/")
}
