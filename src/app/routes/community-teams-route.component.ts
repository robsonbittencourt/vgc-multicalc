import { Component, inject, OnInit } from "@angular/core"
import { CommunityTeamsComponent } from "@pages/community-teams/community-teams.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

const PAGE: PageSeo = {
  path: "/teams",
  image: "teams",
  title: "Pokémon Champions VGC Teams — Replica Team Codes & IDs",
  description: "Pokémon Champions replica teams from Regionals, Worlds and Global Challenges, with Team IDs, full sets and Stat Points. Open any team in the calc.",
  breadcrumb: { label: "Teams", path: "/teams" }
}

@Component({
  selector: "app-community-teams-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header />
      } @else {
        <app-header-mobile [showModeSelector]="false" />
      }
      <app-community-teams />
    </div>
  `,
  imports: [HeaderComponent, HeaderMobileComponent, CommunityTeamsComponent]
})
export class CommunityTeamsRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.enableCommunityTeams()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
