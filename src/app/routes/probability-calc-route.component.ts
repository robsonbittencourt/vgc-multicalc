import { Component, inject, OnInit } from "@angular/core"
import { ProbabilityCalcComponent } from "@pages/probability-calc/probability-calc/probability-calc.component"
import { ProbabilityCalcMobileComponent } from "@pages/probability-calc/probability-calc-mobile/probability-calc-mobile.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

const PAGE: PageSeo = {
  path: "/probability-calc",
  image: "probability-calc",
  title: "Pokémon Move Probability Calculator for Champions & VGC",
  description: "Pokémon probability calculator for Pokémon Champions and VGC. Analyze move accuracy, consistency score, secondary effects, and game mechanic probabilities across multiple turns.",
  breadcrumb: { label: "Probability Calculator", path: "/probability-calc" }
}

@Component({
  selector: "app-probability-calc-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header />
        <app-probability-calc />
      } @else {
        <app-header-mobile />
        <app-probability-calc-mobile />
      }
    </div>
  `,
  imports: [HeaderComponent, ProbabilityCalcComponent, HeaderMobileComponent, ProbabilityCalcMobileComponent]
})
export class ProbabilityCalcRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.enableProbabilityCalc()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
