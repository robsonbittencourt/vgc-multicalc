import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/it/probability-calc/consistency-score-f86b7b09.webp", width: 919, height: 230 },
    dark: { src: "assets/media/how-to-use/it/probability-calc/consistency-score-dark-ea254d60.webp", width: 919, height: 230 },
    lightMobile: { src: "assets/media/how-to-use/it/probability-calc/consistency-score-mobile-be514fe8.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/it/probability-calc/consistency-score-mobile-dark-d8f1e49a.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/it/probability-calc/move-probabilities-609c6032.webp", width: 919, height: 316 },
    dark: { src: "assets/media/how-to-use/it/probability-calc/move-probabilities-dark-1fac6ff2.webp", width: 919, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/it/probability-calc/move-probabilities-mobile-3dee8f6a.webp", width: 740, height: 964 },
    darkMobile: { src: "assets/media/how-to-use/it/probability-calc/move-probabilities-mobile-dark-f3308d08.webp", width: 740, height: 964 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/it/probability-calc/combined-probability-3e1c4878.webp", width: 919, height: 121 },
    dark: { src: "assets/media/how-to-use/it/probability-calc/combined-probability-dark-47e83cb3.webp", width: 919, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/it/probability-calc/combined-probability-mobile-113170a2.webp", width: 740, height: 530 },
    darkMobile: { src: "assets/media/how-to-use/it/probability-calc/combined-probability-mobile-dark-bdbe8c9a.webp", width: 740, height: 530 }
  },
  field: {
    light: { src: "assets/media/how-to-use/it/probability-calc/field-cbc930e1.webp", width: 919, height: 93 },
    dark: { src: "assets/media/how-to-use/it/probability-calc/field-dark-c6adcd72.webp", width: 919, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/it/probability-calc/field-mobile-f6c8b857.webp", width: 740, height: 194 },
    darkMobile: { src: "assets/media/how-to-use/it/probability-calc/field-mobile-dark-9b163e7f.webp", width: 740, height: 194 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/it/probability-calc/reference-tables-798a8e0d.webp", width: 1600, height: 541 },
    dark: { src: "assets/media/how-to-use/it/probability-calc/reference-tables-dark-388d646b.webp", width: 1600, height: 541 },
    lightMobile: { src: "assets/media/how-to-use/it/probability-calc/reference-tables-mobile-94a87c9d.webp", width: 782, height: 4484 },
    darkMobile: { src: "assets/media/how-to-use/it/probability-calc/reference-tables-mobile-dark-ded6c5c2.webp", width: 782, height: 4484 }
  }
} satisfies Record<string, HowToUseImage>
