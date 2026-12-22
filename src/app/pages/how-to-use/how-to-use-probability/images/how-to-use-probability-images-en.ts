import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/en/probability-calc/consistency-score-7ac3fdc3.webp", width: 940, height: 231 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/consistency-score-dark-747fa156.webp", width: 940, height: 231 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/consistency-score-mobile-d19de022.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/consistency-score-mobile-dark-6483d3ce.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/en/probability-calc/move-probabilities-976f22d3.webp", width: 940, height: 317 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/move-probabilities-dark-bfbbf1dd.webp", width: 940, height: 317 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/move-probabilities-mobile-06c9d019.webp", width: 740, height: 964 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/move-probabilities-mobile-dark-6453d0fd.webp", width: 740, height: 964 }
  },
  opponent: {
    light: { src: "assets/media/how-to-use/en/probability-calc/opponent-f94648d0.webp", width: 940, height: 107 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/opponent-dark-957fa99a.webp", width: 940, height: 107 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/opponent-mobile-9c63d177.webp", width: 740, height: 396 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/opponent-mobile-dark-cdffcf98.webp", width: 740, height: 396 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/en/probability-calc/combined-probability-9ff1808a.webp", width: 940, height: 121 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/combined-probability-dark-8960aa7f.webp", width: 940, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/combined-probability-mobile-c6eb2d09.webp", width: 740, height: 532 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/combined-probability-mobile-dark-188cb577.webp", width: 740, height: 532 }
  },
  field: {
    light: { src: "assets/media/how-to-use/en/probability-calc/field-bea1ba37.webp", width: 940, height: 93 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/field-dark-0a85c42c.webp", width: 940, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/field-mobile-a99434f7.webp", width: 740, height: 192 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/field-mobile-dark-ccd0af4f.webp", width: 740, height: 192 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/en/probability-calc/reference-tables-29615394.webp", width: 1600, height: 528 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/reference-tables-dark-c1d4421a.webp", width: 1600, height: 528 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/reference-tables-mobile-3f531c78.webp", width: 782, height: 4172 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/reference-tables-mobile-dark-699ea64c.webp", width: 782, height: 4172 }
  }
} satisfies Record<string, HowToUseImage>
