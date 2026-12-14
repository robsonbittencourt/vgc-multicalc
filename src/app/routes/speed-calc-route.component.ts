import { Component, inject, OnInit } from "@angular/core"
import { SpeedCalcComponent } from "@pages/speed-calc/speed-calc/speed-calc.component"
import { SpeedCalcMobileComponent } from "@pages/speed-calc/speed-calc-mobile/speed-calc-mobile.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

const PAGE: PageSeo = {
  path: "/speed-calc",
  image: "speed-calc",
  title: "Pokémon Champions Speed Tiers & Speed Calculator for VGC",
  description: "Pokémon speed calculator for Pokémon Champions and VGC. Compare speed tiers, Tailwind, Trick Room and nature modifiers to master initiative order.",
  breadcrumb: { label: "Speed Calculator", path: "/speed-calc" }
}

@Component({
  selector: "app-speed-calc-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header />
        <app-speed-calc />
      } @else {
        <app-header-mobile />
        <app-speed-calc-mobile />
      }
    </div>
  `,
  imports: [HeaderComponent, SpeedCalcComponent, HeaderMobileComponent, SpeedCalcMobileComponent]
})
export class SpeedCalcRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.enableSpeedCalc()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
