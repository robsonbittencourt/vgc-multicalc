import { Component, inject, OnInit } from "@angular/core"
import { TeamListPageComponent } from "@pages/team-list/team-list-page.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

const PAGE: PageSeo = {
  path: "/team-list",
  title: "Create a Pokémon VGC Team List PDF",
  description: "Fill the Play! Pokémon VG team list PDF from Showdown text or a PokePaste, VR Pastes or VGC Multi Calc paste link.",
  breadcrumb: { label: "Team List", path: "/team-list" }
}

@Component({
  selector: "app-team-list-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header [showModeSelector]="false" />
      } @else {
        <app-header-mobile [showModeSelector]="false" />
      }
      <app-team-list-page />
    </div>
  `,
  imports: [HeaderComponent, HeaderMobileComponent, TeamListPageComponent]
})
export class TeamListRouteComponent implements OnInit {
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
