import { Component, effect, inject, OnDestroy } from "@angular/core"
import { DOCUMENT } from "@angular/common"
import { RouterLink } from "@angular/router"
import { MatCardModule } from "@angular/material/card"
import { MatIconModule } from "@angular/material/icon"
import { FieldStore } from "@store/field-store"
import { FIELD_CONTEXT } from "@store/tokens/field-context.token"
import { AutomaticFieldService } from "@store/automatic-field/automatic-field-service"
import { LanguageStore } from "@store/language-store"
import { JsonLdService } from "@app/services/json-ld.service"
import { PageSeo, usePageSeo } from "@app/services/seo.service"
import { translateTo } from "@app/i18n/ui-text"
import { TranslatePipe } from "@shared/localize/translate.pipe"

const PAGE: PageSeo = {
  path: "/how-to-use",
  title: "How to Use VGC Multi Calc: Guide & Features",
  description: "Learn how to use VGC Multi Calc: multi-target damage calcs, the SP Optimizer, speed tiers, type coverage, probabilities and tournament teams for Pokémon Champions and VGC.",
  breadcrumb: { label: "How to Use", path: "/how-to-use" }
}

const FAQ = [
  {
    question: "What is VGC Multi Calc?",
    answer:
      "VGC Multi Calc is a free damage calculator for Pokémon Champions and VGC. Besides the classic One vs One calc, it calcs one Pokémon against a whole list of opponents at once, so you can check your team against the format in a single view."
  },
  {
    question: "How do Stat Points (SPs) and Natures affect damage?",
    answer:
      "In Pokémon Champions, each Pokémon has 66 Stat Points (SPs) to spread, up to 32 in one stat. SPs and the Nature set the final stats: offensive SPs raise the damage you deal and defensive SPs decide which hits you survive. VGC Multi Calc updates the damage rolls and the KO chance as you change them, and the SP Optimizer finds the fewest SPs for a goal."
  },
  {
    question: "What is the difference between OHKO and 2HKO?",
    answer: "OHKO (One-Hit KO) means the move knocks out the target in one hit. 2HKO (Two-Hit KO) means it takes two hits. VGC Multi Calc shows all 16 damage rolls of a move and the chance of each KO."
  },
  {
    question: "Does VGC Multi Calc support Pokémon Champions?",
    answer: "Yes. Pokémon Champions is the default mode, with its Regulations, Mega Evolutions, Stat Points and all available Pokémon, moves, abilities and items. Use the Champions / National Dex switch in the Menu to change modes."
  }
]

@Component({
  selector: "app-how-to-use",
  imports: [MatCardModule, MatIconModule, RouterLink, TranslatePipe],
  templateUrl: "./how-to-use.component.html",
  styleUrl: "./how-to-use.component.scss",
  providers: [FieldStore, AutomaticFieldService, { provide: FIELD_CONTEXT, useValue: "how-to-use" }]
})
export class HowToUseComponent implements OnDestroy {
  readonly faq = FAQ

  private document = inject(DOCUMENT)
  private jsonLd = inject(JsonLdService)
  private languageStore = inject(LanguageStore)

  constructor() {
    usePageSeo(() => PAGE)

    effect(() => {
      const translate = translateTo(this.languageStore.language())

      this.jsonLd.set("faq-schema", {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.map(({ question, answer }) => ({ "@type": "Question", name: translate(question), acceptedAnswer: { "@type": "Answer", text: translate(answer) } }))
      })
    })
  }

  ngOnDestroy() {
    this.document.getElementById("faq-schema")?.remove()
  }
}
