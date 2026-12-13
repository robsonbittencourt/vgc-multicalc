import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/zh-Hans/probability-calc/consistency-score-5af85108.webp", width: 919, height: 235 },
    dark: { src: "assets/media/how-to-use/zh-Hans/probability-calc/consistency-score-dark-234d2888.webp", width: 919, height: 235 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/consistency-score-mobile-bcfd6d7d.webp", width: 740, height: 602 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/consistency-score-mobile-dark-54879160.webp", width: 740, height: 602 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/zh-Hans/probability-calc/move-probabilities-6b18faac.webp", width: 919, height: 321 },
    dark: { src: "assets/media/how-to-use/zh-Hans/probability-calc/move-probabilities-dark-1f1c03d7.webp", width: 919, height: 321 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/move-probabilities-mobile-a7e34044.webp", width: 740, height: 974 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/move-probabilities-mobile-dark-41795cd3.webp", width: 740, height: 974 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/zh-Hans/probability-calc/combined-probability-88f32519.webp", width: 919, height: 131 },
    dark: { src: "assets/media/how-to-use/zh-Hans/probability-calc/combined-probability-dark-e1bb9568.webp", width: 919, height: 131 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/combined-probability-mobile-e1e14230.webp", width: 740, height: 564 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/combined-probability-mobile-dark-16896a1a.webp", width: 740, height: 564 }
  },
  field: {
    light: { src: "assets/media/how-to-use/zh-Hans/probability-calc/field-2eb3c116.webp", width: 919, height: 98 },
    dark: { src: "assets/media/how-to-use/zh-Hans/probability-calc/field-dark-c8971392.webp", width: 919, height: 98 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/field-mobile-ead4a26a.webp", width: 740, height: 204 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/field-mobile-dark-17774b30.webp", width: 740, height: 204 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/zh-Hans/probability-calc/reference-tables-47694461.webp", width: 1600, height: 556 },
    dark: { src: "assets/media/how-to-use/zh-Hans/probability-calc/reference-tables-dark-4d55f64e.webp", width: 1600, height: 556 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/reference-tables-mobile-8073fa94.webp", width: 782, height: 4678 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/probability-calc/reference-tables-mobile-dark-afd3d0df.webp", width: 782, height: 4678 }
  }
} satisfies Record<string, HowToUseImage>
