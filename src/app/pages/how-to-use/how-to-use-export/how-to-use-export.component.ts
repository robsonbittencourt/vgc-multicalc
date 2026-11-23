import { Component } from "@angular/core"
import { HowToUseSubpageComponent } from "@pages/how-to-use/how-to-use-subpage/how-to-use-subpage.component"
import { HowToUseContent, HowToUseContentComponent } from "@pages/how-to-use/how-to-use-content/how-to-use-content.component"
import { HowToUseExportEnComponent } from "@pages/how-to-use/how-to-use-export/content/how-to-use-export-en.component"
import { HowToUseSubpageSeo } from "@pages/how-to-use/how-to-use-subpage/how-to-use-subpage-seo"

@Component({
  selector: "app-how-to-use-export",
  imports: [HowToUseSubpageComponent, HowToUseContentComponent],
  templateUrl: "./how-to-use-export.component.html",
  styleUrl: "./how-to-use-export.component.scss"
})
export class HowToUseExportComponent extends HowToUseSubpageSeo {
  protected readonly pageTitle = "Exporting & Sharing — How to Use VGC Multi Calc"
  protected readonly pageDescription = "Export your sets in Pokémon Showdown format, share your team as a Paste or fill in the tournament Team List."
  protected readonly pageSlug = "export-data"

  protected readonly content: HowToUseContent = {
    en: HowToUseExportEnComponent,
    translations: {
      es: () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-es.component").then(m => m.HowToUseExportEsComponent),
      "es-419": () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-es-419.component").then(m => m.HowToUseExportEs419Component),
      ja: () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-ja.component").then(m => m.HowToUseExportJaComponent),
      "pt-BR": () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-pt-BR.component").then(m => m.HowToUseExportPtBrComponent),
      "zh-Hant": () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-zh-Hant.component").then(m => m.HowToUseExportZhHantComponent),
      "zh-Hans": () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-zh-Hans.component").then(m => m.HowToUseExportZhHansComponent),
      ko: () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-ko.component").then(m => m.HowToUseExportKoComponent),
      it: () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-it.component").then(m => m.HowToUseExportItComponent),
      de: () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-de.component").then(m => m.HowToUseExportDeComponent),
      fr: () => import("@pages/how-to-use/how-to-use-export/content/how-to-use-export-fr.component").then(m => m.HowToUseExportFrComponent)
    }
  }
}
