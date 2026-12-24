import { Component, inject, OnInit } from "@angular/core"
import { BoxesComponent } from "@pages/boxes/boxes/boxes.component"
import { HeaderMobileComponent } from "@layout/header-mobile/header-mobile.component"
import { HeaderComponent } from "@layout/header/header.component"
import { MenuStore } from "@store/menu-store"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"

const PAGE: PageSeo = {
  path: "/boxes",
  title: "Pokémon Boxes and Teams for Champions & VGC",
  description: "Organize your Pokémon Champions and VGC teams and saved sets, and search Pokémon by type, move, ability or item."
}

@Component({
  selector: "app-boxes-route",
  styleUrls: ["./route-container.scss"],
  template: `
    <div class="container">
      @if (isDesktop()) {
        <app-header />
        <app-boxes />
      } @else {
        <app-header-mobile />
        <p>{{ "Boxes is only available on desktop for now." | t }}</p>
      }
    </div>
  `,
  imports: [HeaderComponent, HeaderMobileComponent, BoxesComponent, TranslatePipe]
})
export class BoxesRouteComponent implements OnInit {
  private menuStore = inject(MenuStore)
  private deviceDetectorService = inject(DeviceDetectorService)

  constructor() {
    usePageSeo(() => PAGE)
  }

  ngOnInit() {
    this.menuStore.enableBoxes()
  }

  isDesktop(): boolean {
    return this.deviceDetectorService.isDesktop()
  }
}
