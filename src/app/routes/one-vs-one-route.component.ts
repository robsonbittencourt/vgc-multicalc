import { Component, inject, OnInit } from "@angular/core"
import { SimpleCalcComponent } from "@pages/simple-calc/simple-calc/simple-calc.component"
import { SimpleCalcMobileComponent } from "@pages/simple-calc/simple-calc-mobile/simple-calc-mobile.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

const PAGE: PageSeo = {
  path: "/one-vs-one",
  title: "Pokémon Damage Calculator — One vs One",
  description: "Classic one-on-one Pokémon damage calculator for Pokémon Champions and VGC. Detailed side-by-side analysis with EVs, Natures, abilities and damage rolls.",
  canonicalPath: "/",
  breadcrumb: { label: "One vs One", path: "/one-vs-one" }
}

@Component({
  selector: "app-one-vs-one-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header />
        <app-simple-calc />
      } @else {
        <app-header-mobile />
        <app-simple-calc-mobile />
      }
    </div>
  `,
  imports: [HeaderComponent, SimpleCalcComponent, HeaderMobileComponent, SimpleCalcMobileComponent]
})
export class OneVsOneRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.enableOneVsOne()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
