import { Component, inject, OnInit } from "@angular/core"
import { FeedbackPageComponent } from "@pages/feedback/feedback-page.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

const PAGE: PageSeo = {
  path: "/feedback",
  title: "Send Feedback to VGC Multi Calc",
  description: "Report a bug or suggest an improvement for VGC Multi Calc, with screenshots.",
  breadcrumb: { label: "Feedback", path: "/feedback" }
}

@Component({
  selector: "app-feedback-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header [showModeSelector]="false" />
      } @else {
        <app-header-mobile [showModeSelector]="false" />
      }
      <app-feedback-page />
    </div>
  `,
  imports: [HeaderComponent, HeaderMobileComponent, FeedbackPageComponent]
})
export class FeedbackRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.clearNavigation()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
