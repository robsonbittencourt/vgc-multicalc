import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/de/probability-calc/consistency-score-b9c3ac52.webp", width: 940, height: 231 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/consistency-score-dark-31bf1451.webp", width: 940, height: 231 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/consistency-score-mobile-16b063dc.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/consistency-score-mobile-dark-bb8a96fb.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/de/probability-calc/move-probabilities-6c731c14.webp", width: 940, height: 317 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/move-probabilities-dark-c518eb8c.webp", width: 940, height: 317 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/move-probabilities-mobile-4b9f456a.webp", width: 740, height: 1006 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/move-probabilities-mobile-dark-58e74663.webp", width: 740, height: 1006 }
  },
  opponent: {
    light: { src: "assets/media/how-to-use/de/probability-calc/opponent-8a4a5c53.webp", width: 940, height: 107 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/opponent-dark-e21d0204.webp", width: 940, height: 107 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/opponent-mobile-bd197f99.webp", width: 740, height: 396 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/opponent-mobile-dark-357e812c.webp", width: 740, height: 396 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/de/probability-calc/combined-probability-ba4594ad.webp", width: 940, height: 121 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/combined-probability-dark-7056bd73.webp", width: 940, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/combined-probability-mobile-0352f13e.webp", width: 740, height: 532 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/combined-probability-mobile-dark-572cfec1.webp", width: 740, height: 532 }
  },
  field: {
    light: { src: "assets/media/how-to-use/de/probability-calc/field-270edd66.webp", width: 940, height: 93 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/field-dark-25205541.webp", width: 940, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/field-mobile-8f9f34bf.webp", width: 740, height: 280 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/field-mobile-dark-6ce921c5.webp", width: 740, height: 280 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/de/probability-calc/reference-tables-1b5790a2.webp", width: 1600, height: 541 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/reference-tables-dark-455f0825.webp", width: 1600, height: 541 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/reference-tables-mobile-cce07fe1.webp", width: 782, height: 4228 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/reference-tables-mobile-dark-72d744de.webp", width: 782, height: 4228 }
  }
} satisfies Record<string, HowToUseImage>
