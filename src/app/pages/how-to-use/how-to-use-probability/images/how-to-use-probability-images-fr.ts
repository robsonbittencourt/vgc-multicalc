import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/consistency-score-302ef439.webp", width: 919, height: 230 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/consistency-score-dark-bb5c8bf2.webp", width: 919, height: 230 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/consistency-score-mobile-951f5013.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/consistency-score-mobile-dark-c5be7598.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/move-probabilities-7eaef9ed.webp", width: 919, height: 316 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/move-probabilities-dark-96322bb0.webp", width: 919, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/move-probabilities-mobile-65637e9b.webp", width: 740, height: 964 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/move-probabilities-mobile-dark-8c1833eb.webp", width: 740, height: 964 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/combined-probability-6ddfbf73.webp", width: 919, height: 121 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/combined-probability-dark-733dbb8e.webp", width: 919, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/combined-probability-mobile-8d88860e.webp", width: 740, height: 530 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/combined-probability-mobile-dark-ecdc317f.webp", width: 740, height: 530 }
  },
  field: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/field-9a92e38d.webp", width: 919, height: 93 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/field-dark-07f69d83.webp", width: 919, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/field-mobile-b0c6875c.webp", width: 740, height: 194 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/field-mobile-dark-0b1333b6.webp", width: 740, height: 194 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/fr/probability-calc/reference-tables-4fa0c2fa.webp", width: 1600, height: 541 },
    dark: { src: "assets/media/how-to-use/fr/probability-calc/reference-tables-dark-c285c541.webp", width: 1600, height: 541 },
    lightMobile: { src: "assets/media/how-to-use/fr/probability-calc/reference-tables-mobile-943e1fdc.webp", width: 782, height: 4452 },
    darkMobile: { src: "assets/media/how-to-use/fr/probability-calc/reference-tables-mobile-dark-cca3692d.webp", width: 782, height: 4452 }
  }
} satisfies Record<string, HowToUseImage>
