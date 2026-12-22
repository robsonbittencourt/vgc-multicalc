import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/consistency-score-f1faab04.webp", width: 940, height: 231 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/consistency-score-dark-b1b1287b.webp", width: 940, height: 231 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/consistency-score-mobile-ed15d054.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/consistency-score-mobile-dark-110310c7.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/move-probabilities-d00ab43e.webp", width: 940, height: 317 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/move-probabilities-dark-efb7fa5b.webp", width: 940, height: 317 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/move-probabilities-mobile-7112b8cb.webp", width: 740, height: 1006 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/move-probabilities-mobile-dark-017a1b3c.webp", width: 740, height: 1006 }
  },
  opponent: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/opponent-ff7ab56e.webp", width: 940, height: 107 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/opponent-dark-507dd72c.webp", width: 940, height: 107 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/opponent-mobile-0ab9907b.webp", width: 740, height: 396 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/opponent-mobile-dark-e9c6a9db.webp", width: 740, height: 396 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/combined-probability-9184dcac.webp", width: 940, height: 121 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/combined-probability-dark-950ab693.webp", width: 940, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/combined-probability-mobile-d7762ff3.webp", width: 740, height: 532 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/combined-probability-mobile-dark-79c64fe2.webp", width: 740, height: 532 }
  },
  field: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/field-6c5cf9aa.webp", width: 940, height: 93 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/field-dark-3f440e6e.webp", width: 940, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/field-mobile-f469a81a.webp", width: 740, height: 192 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/field-mobile-dark-10a401e0.webp", width: 740, height: 192 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/reference-tables-7d9e1636.webp", width: 1600, height: 541 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/reference-tables-dark-0bbe6e55.webp", width: 1600, height: 541 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/reference-tables-mobile-9cd47c6f.webp", width: 782, height: 4324 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/reference-tables-mobile-dark-563320f4.webp", width: 782, height: 4324 }
  }
} satisfies Record<string, HowToUseImage>
