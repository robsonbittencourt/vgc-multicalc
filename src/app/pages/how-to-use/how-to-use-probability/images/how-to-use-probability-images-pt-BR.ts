import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/pt-BR/probability-calc/consistency-score-e9cf2778.webp", width: 919, height: 230 },
    dark: { src: "assets/media/how-to-use/pt-BR/probability-calc/consistency-score-dark-03e9095c.webp", width: 919, height: 230 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/consistency-score-mobile-48f75b0b.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/consistency-score-mobile-dark-9c81691d.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/pt-BR/probability-calc/move-probabilities-7c255a1d.webp", width: 919, height: 316 },
    dark: { src: "assets/media/how-to-use/pt-BR/probability-calc/move-probabilities-dark-bdf14883.webp", width: 919, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/move-probabilities-mobile-3a2bdaf6.webp", width: 740, height: 1006 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/move-probabilities-mobile-dark-ef2c26da.webp", width: 740, height: 1006 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/pt-BR/probability-calc/combined-probability-b66a3514.webp", width: 919, height: 121 },
    dark: { src: "assets/media/how-to-use/pt-BR/probability-calc/combined-probability-dark-941b0666.webp", width: 919, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/combined-probability-mobile-19e247f1.webp", width: 740, height: 530 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/combined-probability-mobile-dark-18e7c1d8.webp", width: 740, height: 530 }
  },
  field: {
    light: { src: "assets/media/how-to-use/pt-BR/probability-calc/field-99c9f68f.webp", width: 919, height: 93 },
    dark: { src: "assets/media/how-to-use/pt-BR/probability-calc/field-dark-e724cf5d.webp", width: 919, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/field-mobile-0fec8197.webp", width: 740, height: 194 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/field-mobile-dark-8bc60c21.webp", width: 740, height: 194 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/pt-BR/probability-calc/reference-tables-3bb00739.webp", width: 1600, height: 528 },
    dark: { src: "assets/media/how-to-use/pt-BR/probability-calc/reference-tables-dark-31664215.webp", width: 1600, height: 528 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/reference-tables-mobile-1c2efc3c.webp", width: 782, height: 4452 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/probability-calc/reference-tables-mobile-dark-9015ea5a.webp", width: 782, height: 4452 }
  }
} satisfies Record<string, HowToUseImage>
