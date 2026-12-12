import { afterNextRender, Component, computed, inject, OnInit, signal } from "@angular/core"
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
  announcementVisible = signal(false)

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(event => event.urlAfterRedirects)
    ),
    { initialValue: "" }
  )

  showAnnouncement = computed(() => this.appReady() && !isPastePath(this.currentUrl()))
  showFeedbackReply = computed(() => this.appReady() && !this.announcementVisible())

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

function isPastePath(url: string): boolean {
  const path = splitLanguagePath(url).path.split(/[?#]/)[0]

  return path === "/paste" || path.startsWith("/paste/")
}
