import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/en/probability-calc/consistency-score-e60ea99c.webp", width: 919, height: 230 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/consistency-score-dark-a452e728.webp", width: 919, height: 230 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/consistency-score-mobile-aa681d9c.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/consistency-score-mobile-dark-2f6b183e.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/en/probability-calc/move-probabilities-6d99c315.webp", width: 919, height: 316 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/move-probabilities-dark-bbff9792.webp", width: 919, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/move-probabilities-mobile-6e047a4c.webp", width: 740, height: 964 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/move-probabilities-mobile-dark-1c2703c3.webp", width: 740, height: 964 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/en/probability-calc/combined-probability-5c86956e.webp", width: 919, height: 121 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/combined-probability-dark-15b647a6.webp", width: 919, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/combined-probability-mobile-c7a34ef6.webp", width: 740, height: 530 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/combined-probability-mobile-dark-d106ae96.webp", width: 740, height: 530 }
  },
  field: {
    light: { src: "assets/media/how-to-use/en/probability-calc/field-7022348f.webp", width: 919, height: 93 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/field-dark-4c4c9ab1.webp", width: 919, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/field-mobile-2c862413.webp", width: 740, height: 194 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/field-mobile-dark-23ed4472.webp", width: 740, height: 194 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/en/probability-calc/reference-tables-1ac452ca.webp", width: 1600, height: 528 },
    dark: { src: "assets/media/how-to-use/en/probability-calc/reference-tables-dark-0e0bcdcf.webp", width: 1600, height: 528 },
    lightMobile: { src: "assets/media/how-to-use/en/probability-calc/reference-tables-mobile-0bf19a3b.webp", width: 782, height: 4420 },
    darkMobile: { src: "assets/media/how-to-use/en/probability-calc/reference-tables-mobile-dark-42154af6.webp", width: 782, height: 4420 }
  }
} satisfies Record<string, HowToUseImage>
