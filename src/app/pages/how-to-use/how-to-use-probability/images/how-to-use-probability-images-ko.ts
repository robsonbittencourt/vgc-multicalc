import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/consistency-score-d89d71e0.webp", width: 919, height: 235 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/consistency-score-dark-f52c531f.webp", width: 919, height: 235 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/consistency-score-mobile-cc055876.webp", width: 740, height: 602 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/consistency-score-mobile-dark-6aa2b6ba.webp", width: 740, height: 602 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/move-probabilities-765df548.webp", width: 919, height: 321 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/move-probabilities-dark-2f6f0cb8.webp", width: 919, height: 321 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/move-probabilities-mobile-bf6b63bc.webp", width: 740, height: 974 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/move-probabilities-mobile-dark-0eb4f6a8.webp", width: 740, height: 974 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/combined-probability-7e121876.webp", width: 919, height: 131 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/combined-probability-dark-80c51367.webp", width: 919, height: 131 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/combined-probability-mobile-0ba55dcb.webp", width: 740, height: 564 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/combined-probability-mobile-dark-5854565f.webp", width: 740, height: 564 }
  },
  field: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/field-acf87ad6.webp", width: 919, height: 98 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/field-dark-ba1b7db6.webp", width: 919, height: 98 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/field-mobile-bff09c5c.webp", width: 740, height: 204 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/field-mobile-dark-7d68aefc.webp", width: 740, height: 204 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/reference-tables-1aef237e.webp", width: 1600, height: 573 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/reference-tables-dark-42e6a571.webp", width: 1600, height: 573 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/reference-tables-mobile-e24c5e42.webp", width: 782, height: 4558 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/reference-tables-mobile-dark-9385ac75.webp", width: 782, height: 4558 }
  }
} satisfies Record<string, HowToUseImage>
