import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/consistency-score-2e1762d9.webp", width: 919, height: 235 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/consistency-score-dark-ae1637e4.webp", width: 919, height: 235 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/consistency-score-mobile-639c3642.webp", width: 740, height: 602 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/consistency-score-mobile-dark-3af0f79c.webp", width: 740, height: 602 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/move-probabilities-c092bfa3.webp", width: 919, height: 321 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/move-probabilities-dark-28007965.webp", width: 919, height: 321 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/move-probabilities-mobile-c9cd6bf7.webp", width: 740, height: 1062 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/move-probabilities-mobile-dark-1a706a78.webp", width: 740, height: 1062 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/combined-probability-05b99b8c.webp", width: 919, height: 131 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/combined-probability-dark-84858966.webp", width: 919, height: 131 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/combined-probability-mobile-9a8be402.webp", width: 740, height: 564 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/combined-probability-mobile-dark-26b92330.webp", width: 740, height: 564 }
  },
  field: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/field-21ccda3d.webp", width: 919, height: 98 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/field-dark-110982df.webp", width: 919, height: 98 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/field-mobile-c86be265.webp", width: 740, height: 292 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/field-mobile-dark-2cfe17d6.webp", width: 740, height: 292 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/ja/probability-calc/reference-tables-fc297a98.webp", width: 1600, height: 556 },
    dark: { src: "assets/media/how-to-use/ja/probability-calc/reference-tables-dark-af130381.webp", width: 1600, height: 556 },
    lightMobile: { src: "assets/media/how-to-use/ja/probability-calc/reference-tables-mobile-1249e323.webp", width: 782, height: 4758 },
    darkMobile: { src: "assets/media/how-to-use/ja/probability-calc/reference-tables-mobile-dark-4112540f.webp", width: 782, height: 4758 }
  }
} satisfies Record<string, HowToUseImage>
