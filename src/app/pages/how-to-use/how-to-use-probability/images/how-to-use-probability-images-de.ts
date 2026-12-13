import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const PROBABILITY_IMAGES = {
  consistencyScore: {
    light: { src: "assets/media/how-to-use/de/probability-calc/consistency-score-e22934a8.webp", width: 919, height: 230 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/consistency-score-dark-5219d32f.webp", width: 919, height: 230 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/consistency-score-mobile-401401a3.webp", width: 740, height: 592 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/consistency-score-mobile-dark-2450bbe4.webp", width: 740, height: 592 }
  },
  moveProbabilities: {
    light: { src: "assets/media/how-to-use/de/probability-calc/move-probabilities-51131734.webp", width: 919, height: 316 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/move-probabilities-dark-b64458fb.webp", width: 919, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/move-probabilities-mobile-cbc40d70.webp", width: 740, height: 964 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/move-probabilities-mobile-dark-cf27195a.webp", width: 740, height: 964 }
  },
  combinedProbability: {
    light: { src: "assets/media/how-to-use/de/probability-calc/combined-probability-f51b8b0c.webp", width: 919, height: 121 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/combined-probability-dark-e50d1d0d.webp", width: 919, height: 121 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/combined-probability-mobile-90a9dfb2.webp", width: 740, height: 530 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/combined-probability-mobile-dark-0e70d3d0.webp", width: 740, height: 530 }
  },
  field: {
    light: { src: "assets/media/how-to-use/de/probability-calc/field-66722943.webp", width: 919, height: 93 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/field-dark-add37dcc.webp", width: 919, height: 93 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/field-mobile-0362a859.webp", width: 740, height: 282 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/field-mobile-dark-abba64fd.webp", width: 740, height: 282 }
  },
  referenceTables: {
    light: { src: "assets/media/how-to-use/de/probability-calc/reference-tables-bd5b7c10.webp", width: 1600, height: 541 },
    dark: { src: "assets/media/how-to-use/de/probability-calc/reference-tables-dark-62c5f10f.webp", width: 1600, height: 541 },
    lightMobile: { src: "assets/media/how-to-use/de/probability-calc/reference-tables-mobile-a739ce5f.webp", width: 782, height: 4324 },
    darkMobile: { src: "assets/media/how-to-use/de/probability-calc/reference-tables-mobile-dark-bdbb9ec1.webp", width: 782, height: 4324 }
  }
} satisfies Record<string, HowToUseImage>
