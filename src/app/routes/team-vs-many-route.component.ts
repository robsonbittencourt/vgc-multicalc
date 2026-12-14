import { Component, inject, OnInit } from "@angular/core"
import { MultiCalcComponent } from "@pages/multi-calc/multi-calc/multi-calc.component"
import { MultiCalcMobileComponent } from "@pages/multi-calc/multi-calc-mobile/multi-calc-mobile.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"
import { FIELD_CONTEXT } from "@store/tokens/field-context.token"

const PAGE: PageSeo = {
  path: "/team-vs-many",
  image: "team-vs-many",
  title: "Pokémon Damage Calculator — Team vs Many",
  description: "Calculate damage from one Pokémon against multiple targets at once. Multi-target damage calculator for Pokémon Champions and VGC Doubles.",
  breadcrumb: { label: "Team vs Many", path: "/team-vs-many" }
}

@Component({
  selector: "app-team-vs-many-route",
  styleUrls: ["./route-container.scss"],
  providers: [{ provide: FIELD_CONTEXT, useValue: "team-vs-many" }],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header />
        <app-multi-calc />
      } @else {
        <app-header-mobile />
        <app-multi-calc-mobile />
      }
    </div>
  `,
  imports: [HeaderComponent, MultiCalcComponent, HeaderMobileComponent, MultiCalcMobileComponent]
})
export class TeamVsManyRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.enableOneVsMany()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
