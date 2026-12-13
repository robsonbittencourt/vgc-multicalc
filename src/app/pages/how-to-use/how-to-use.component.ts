import { Component, computed, effect, inject, linkedSignal, OnDestroy, resource } from "@angular/core"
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
import { Language } from "@data/i18n/localized-names"
import { HowToUseCardImages } from "@pages/how-to-use/how-to-use-card-images"
import { CARD_IMAGES } from "@pages/how-to-use/images/how-to-use-images-en"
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

const CARD_IMAGES_LOADERS: Record<Exclude<Language, "en">, () => Promise<HowToUseCardImages>> = {
  es: () => import("@pages/how-to-use/images/how-to-use-images-es").then(m => m.CARD_IMAGES),
  "es-419": () => import("@pages/how-to-use/images/how-to-use-images-es-419").then(m => m.CARD_IMAGES),
  ja: () => import("@pages/how-to-use/images/how-to-use-images-ja").then(m => m.CARD_IMAGES),
  fr: () => import("@pages/how-to-use/images/how-to-use-images-fr").then(m => m.CARD_IMAGES),
  de: () => import("@pages/how-to-use/images/how-to-use-images-de").then(m => m.CARD_IMAGES),
  it: () => import("@pages/how-to-use/images/how-to-use-images-it").then(m => m.CARD_IMAGES),
  ko: () => import("@pages/how-to-use/images/how-to-use-images-ko").then(m => m.CARD_IMAGES),
  "zh-Hans": () => import("@pages/how-to-use/images/how-to-use-images-zh-Hans").then(m => m.CARD_IMAGES),
  "zh-Hant": () => import("@pages/how-to-use/images/how-to-use-images-zh-Hant").then(m => m.CARD_IMAGES),
  "pt-BR": () => import("@pages/how-to-use/images/how-to-use-images-pt-BR").then(m => m.CARD_IMAGES)
}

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

  private translatedImages = resource({
    params: () => {
      const language = this.languageStore.language()

      return language === "en" ? undefined : { language }
    },
    loader: ({ params }) => CARD_IMAGES_LOADERS[params.language]()
  })

  private loadedImages = computed(() => {
    if (this.languageStore.language() === "en" || this.translatedImages.status() === "error") return CARD_IMAGES

    return this.translatedImages.hasValue() ? this.translatedImages.value() : undefined
  })

  images = linkedSignal<HowToUseCardImages | undefined, HowToUseCardImages | null>({
    source: this.loadedImages,
    computation: (loaded, previous) => loaded ?? previous?.value ?? null
  })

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
