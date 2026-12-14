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
  path: "/many-vs-team",
  image: "many-vs-team",
  title: "Pokémon Damage Calculator — Many vs Team",
  description: "Calculate how much damage multiple Pokémon deal to a single target. Evaluate defensive durability across your entire team for Pokémon Champions and VGC.",
  breadcrumb: { label: "Many vs Team", path: "/many-vs-team" }
}

@Component({
  selector: "app-many-vs-team-route",
  styleUrls: ["./route-container.scss"],
  providers: [{ provide: FIELD_CONTEXT, useValue: "many-vs-team" }],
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
export class ManyVsTeamRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.enableManyVsOne()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
