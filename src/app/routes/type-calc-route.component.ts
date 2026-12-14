import { Component, inject, OnInit } from "@angular/core"
import { TypeCalcComponent } from "@pages/type-calc/type-calc/type-calc.component"
import { TypeCalcMobileComponent } from "@pages/type-calc/type-calc-mobile/type-calc-mobile.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

const PAGE: PageSeo = {
  path: "/type-calc",
  image: "type-calc",
  title: "Pokémon Type Calculator for Champions & VGC",
  description: "Pokémon type calculator for Pokémon Champions and VGC. Analyze offensive and defensive type coverage against your team.",
  breadcrumb: { label: "Type Calculator", path: "/type-calc" }
}

@Component({
  selector: "app-type-calc-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header />
        <app-type-calc />
      } @else {
        <app-header-mobile />
        <app-type-calc-mobile />
      }
    </div>
  `,
  imports: [HeaderComponent, TypeCalcComponent, HeaderMobileComponent, TypeCalcMobileComponent]
})
export class TypeCalcRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.enableTypeCalc()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
