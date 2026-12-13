import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TYPE_CALC_IMAGES = {
  matchup: {
    light: { src: "assets/media/how-to-use/fr/type-calc/matchup-3e91b951.webp", width: 940, height: 549 },
    dark: { src: "assets/media/how-to-use/fr/type-calc/matchup-dark-f882d1c9.webp", width: 940, height: 549 },
    lightMobile: { src: "assets/media/how-to-use/fr/type-calc/matchup-mobile-1aac9ac5.webp", width: 824, height: 1144 },
    darkMobile: { src: "assets/media/how-to-use/fr/type-calc/matchup-mobile-dark-1a4b4f1d.webp", width: 824, height: 1144 }
  },
  offensiveCoverage: {
    light: { src: "assets/media/how-to-use/fr/type-calc/offensive-coverage-cd623a1b.webp", width: 940, height: 766 },
    dark: { src: "assets/media/how-to-use/fr/type-calc/offensive-coverage-dark-0f8c8273.webp", width: 940, height: 766 },
    lightMobile: { src: "assets/media/how-to-use/fr/type-calc/offensive-coverage-mobile-5bcc7ee0.webp", width: 824, height: 1732 },
    darkMobile: { src: "assets/media/how-to-use/fr/type-calc/offensive-coverage-mobile-dark-e33c2497.webp", width: 824, height: 1732 }
  },
  defensiveCoverage: {
    light: { src: "assets/media/how-to-use/fr/type-calc/defensive-coverage-999a9d1b.webp", width: 940, height: 773 },
    dark: { src: "assets/media/how-to-use/fr/type-calc/defensive-coverage-dark-7b210904.webp", width: 940, height: 773 },
    lightMobile: { src: "assets/media/how-to-use/fr/type-calc/defensive-coverage-mobile-25b7fade.webp", width: 824, height: 1746 },
    darkMobile: { src: "assets/media/how-to-use/fr/type-calc/defensive-coverage-mobile-dark-ae437f15.webp", width: 824, height: 1746 }
  },
  coverageInsights: {
    light: { src: "assets/media/how-to-use/fr/type-calc/coverage-insights-adb20f74.webp", width: 940, height: 405 },
    dark: { src: "assets/media/how-to-use/fr/type-calc/coverage-insights-dark-67a9c0ed.webp", width: 940, height: 405 },
    lightMobile: { src: "assets/media/how-to-use/fr/type-calc/coverage-insights-mobile-5a5ce84b.webp", width: 824, height: 1540 },
    darkMobile: { src: "assets/media/how-to-use/fr/type-calc/coverage-insights-mobile-dark-618e43de.webp", width: 824, height: 1540 }
  }
} satisfies Record<string, HowToUseImage>
