import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/es/probability-calc/consistency-score-ef508ade.webp", width: 919, height: 230 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/consistency-score-dark-0fb42ca8.webp", width: 919, height: 230 },
    lightMobile: { src: "assets/media/how-to-use/es-419/probability-calc/consistency-score-mobile-880c411a.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/es-419/probability-calc/consistency-score-mobile-dark-01296e24.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/es/probability-calc/move-probabilities-e9d2d4f8.webp", width: 919, height: 316 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/move-probabilities-dark-7dcb5723.webp", width: 919, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/es-419/probability-calc/move-probabilities-mobile-5a6a6843.webp", width: 740, height: 1052 },
    darkMobile: { src: "assets/media/how-to-use/es-419/probability-calc/move-probabilities-mobile-dark-7d86ef79.webp", width: 740, height: 1052 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/es/probability-calc/combined-probability-e7a80faa.webp", width: 919, height: 121 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/combined-probability-dark-b37ba953.webp", width: 919, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/es-419/probability-calc/combined-probability-mobile-d2bf5f67.webp", width: 740, height: 530 },
    darkMobile: { src: "assets/media/how-to-use/es/probability-calc/combined-probability-mobile-dark-33b5799d.webp", width: 740, height: 530 }
  },
  field: {
    light: { src: "assets/media/how-to-use/es/probability-calc/field-a248ad8e.webp", width: 919, height: 93 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/field-dark-195ccfa7.webp", width: 919, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/es/probability-calc/field-mobile-dfc4b94c.webp", width: 740, height: 282 },
    darkMobile: { src: "assets/media/how-to-use/es/probability-calc/field-mobile-dark-c5826344.webp", width: 740, height: 282 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/es-419/probability-calc/reference-tables-4f3b05fb.webp", width: 1600, height: 528 },
    dark: { src: "assets/media/how-to-use/es-419/probability-calc/reference-tables-dark-adf85d27.webp", width: 1600, height: 528 },
    lightMobile: { src: "assets/media/how-to-use/es-419/probability-calc/reference-tables-mobile-a10da9f4.webp", width: 782, height: 4516 },
    darkMobile: { src: "assets/media/how-to-use/es-419/probability-calc/reference-tables-mobile-dark-a0ca79cf.webp", width: 782, height: 4516 }
  }
} satisfies Record<string, HowToUseImage>
