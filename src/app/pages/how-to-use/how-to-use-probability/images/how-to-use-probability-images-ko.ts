import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/consistency-score-1920f62e.webp", width: 940, height: 235 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/consistency-score-dark-15c6e4f1.webp", width: 940, height: 235 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/consistency-score-mobile-831e96ba.webp", width: 740, height: 602 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/consistency-score-mobile-dark-e2ac6119.webp", width: 740, height: 602 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/move-probabilities-e46211f4.webp", width: 940, height: 331 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/move-probabilities-dark-7e888ee0.webp", width: 940, height: 331 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/move-probabilities-mobile-1ee57190.webp", width: 740, height: 974 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/move-probabilities-mobile-dark-feec9719.webp", width: 740, height: 974 }
  },
  opponent: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/opponent-6dd44f9e.webp", width: 940, height: 117 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/opponent-dark-755693d8.webp", width: 940, height: 117 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/opponent-mobile-12f95616.webp", width: 740, height: 326 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/opponent-mobile-dark-f21c2b2b.webp", width: 740, height: 326 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/combined-probability-87da29df.webp", width: 940, height: 131 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/combined-probability-dark-9b67ad5c.webp", width: 940, height: 131 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/combined-probability-mobile-5131a456.webp", width: 740, height: 566 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/combined-probability-mobile-dark-bf9fe607.webp", width: 740, height: 566 }
  },
  field: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/field-5387a609.webp", width: 940, height: 98 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/field-dark-f735eab9.webp", width: 940, height: 98 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/field-mobile-727e1a97.webp", width: 740, height: 202 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/field-mobile-dark-b79aa6f3.webp", width: 740, height: 202 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/ko/probability-calc/reference-tables-66927a61.webp", width: 1600, height: 573 },
    dark: { src: "assets/media/how-to-use/ko/probability-calc/reference-tables-dark-c46ce786.webp", width: 1600, height: 573 },
    lightMobile: { src: "assets/media/how-to-use/ko/probability-calc/reference-tables-mobile-6cbc63d1.webp", width: 782, height: 4462 },
    darkMobile: { src: "assets/media/how-to-use/ko/probability-calc/reference-tables-mobile-dark-ed9dfb48.webp", width: 782, height: 4462 }
  }
} satisfies Record<string, HowToUseImage>
