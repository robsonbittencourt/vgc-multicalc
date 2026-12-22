import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/consistency-score-c25aec21.webp", width: 940, height: 235 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/consistency-score-dark-7b2f9d2d.webp", width: 940, height: 235 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/consistency-score-mobile-0ab0a0bd.webp", width: 740, height: 602 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/consistency-score-mobile-dark-cc4e2b25.webp", width: 740, height: 602 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/move-probabilities-3cd0d8de.webp", width: 940, height: 331 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/move-probabilities-dark-d823d8f8.webp", width: 940, height: 331 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/move-probabilities-mobile-ef98f6ce.webp", width: 740, height: 1104 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/move-probabilities-mobile-dark-58275d78.webp", width: 740, height: 1104 }
  },
  opponent: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/opponent-3b2bd2e3.webp", width: 940, height: 117 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/opponent-dark-b9fa3fdf.webp", width: 940, height: 117 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/opponent-mobile-56125277.webp", width: 740, height: 414 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/opponent-mobile-dark-73f3c322.webp", width: 740, height: 414 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/combined-probability-1fa901c2.webp", width: 940, height: 131 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/combined-probability-dark-9694fafc.webp", width: 940, height: 131 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/combined-probability-mobile-4a715813.webp", width: 740, height: 566 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/combined-probability-mobile-dark-258517b5.webp", width: 740, height: 566 }
  },
  field: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/field-0edaa655.webp", width: 940, height: 98 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/field-dark-305a95ea.webp", width: 940, height: 98 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/field-mobile-29c784ab.webp", width: 740, height: 290 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/field-mobile-dark-2a6653e3.webp", width: 740, height: 290 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/reference-tables-5fce21cf.webp", width: 1600, height: 556 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/reference-tables-dark-a929f5ac.webp", width: 1600, height: 556 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/reference-tables-mobile-fedb8e93.webp", width: 782, height: 4498 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/reference-tables-mobile-dark-dbab3446.webp", width: 782, height: 4498 }
  }
} satisfies Record<string, HowToUseImage>
