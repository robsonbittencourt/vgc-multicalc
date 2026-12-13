import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/es/probability-calc/consistency-score-ef508ade.webp", width: 919, height: 230 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/consistency-score-dark-0fb42ca8.webp", width: 919, height: 230 },
    lightMobile: { src: "assets/media/how-to-use/es/probability-calc/consistency-score-mobile-287008a9.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/es/probability-calc/consistency-score-mobile-dark-139bff18.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/es/probability-calc/move-probabilities-e9d2d4f8.webp", width: 919, height: 316 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/move-probabilities-dark-7dcb5723.webp", width: 919, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/es/probability-calc/move-probabilities-mobile-aa41aeed.webp", width: 740, height: 964 },
    darkMobile: { src: "assets/media/how-to-use/es/probability-calc/move-probabilities-mobile-dark-43bde473.webp", width: 740, height: 964 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/es/probability-calc/combined-probability-e7a80faa.webp", width: 919, height: 121 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/combined-probability-dark-b37ba953.webp", width: 919, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/es/probability-calc/combined-probability-mobile-b488f6cf.webp", width: 740, height: 530 },
    darkMobile: { src: "assets/media/how-to-use/es/probability-calc/combined-probability-mobile-dark-33b5799d.webp", width: 740, height: 530 }
  },
  field: {
    light: { src: "assets/media/how-to-use/es/probability-calc/field-a248ad8e.webp", width: 919, height: 93 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/field-dark-195ccfa7.webp", width: 919, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/es/probability-calc/field-mobile-dfc4b94c.webp", width: 740, height: 282 },
    darkMobile: { src: "assets/media/how-to-use/es/probability-calc/field-mobile-dark-c5826344.webp", width: 740, height: 282 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/es/probability-calc/reference-tables-e23ae82a.webp", width: 1600, height: 528 },
    dark: { src: "assets/media/how-to-use/es/probability-calc/reference-tables-dark-11a1d6ca.webp", width: 1600, height: 528 },
    lightMobile: { src: "assets/media/how-to-use/es/probability-calc/reference-tables-mobile-836fbbfe.webp", width: 782, height: 4516 },
    darkMobile: { src: "assets/media/how-to-use/es/probability-calc/reference-tables-mobile-dark-211c537b.webp", width: 782, height: 4516 }
  }
} satisfies Record<string, HowToUseImage>
