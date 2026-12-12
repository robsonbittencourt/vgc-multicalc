import { Component, inject, OnInit } from "@angular/core"
import { CreatePastePageComponent } from "@pages/create-paste/create-paste-page.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

const PAGE: PageSeo = {
  path: "/paste",
  title: "Create a Pokémon Team Paste for Champions & VGC",
  description: "Create a shareable paste of your Pokémon Champions or VGC team from Showdown text. Choose SPs or EVs, share an open team sheet or protect it with a password, and open it in the calc.",
  breadcrumb: { label: "Create Paste", path: "/paste" }
}

@Component({
  selector: "app-create-paste-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header [showModeSelector]="false" />
      } @else {
        <app-header-mobile [showModeSelector]="false" />
      }
      <app-create-paste-page />
    </div>
  `,
  imports: [HeaderComponent, HeaderMobileComponent, CreatePastePageComponent]
})
export class CreatePasteRouteComponent implements OnInit {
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
