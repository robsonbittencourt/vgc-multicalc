import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TYPE_CALC_IMAGES = {
  matchup: {
    light: { src: "assets/media/how-to-use/ko/type-calc/matchup-61f8e168.webp", width: 940, height: 549 },
    dark: { src: "assets/media/how-to-use/ko/type-calc/matchup-dark-7c2fe546.webp", width: 940, height: 549 },
    lightMobile: { src: "assets/media/how-to-use/ko/type-calc/matchup-mobile-e1231fff.webp", width: 824, height: 1144 },
    darkMobile: { src: "assets/media/how-to-use/ko/type-calc/matchup-mobile-dark-5bba0272.webp", width: 824, height: 1144 }
  },
  offensiveCoverage: {
    light: { src: "assets/media/how-to-use/ko/type-calc/offensive-coverage-f9345c7e.webp", width: 940, height: 802 },
    dark: { src: "assets/media/how-to-use/ko/type-calc/offensive-coverage-dark-5351c016.webp", width: 940, height: 802 },
    lightMobile: { src: "assets/media/how-to-use/ko/type-calc/offensive-coverage-mobile-bda640e5.webp", width: 824, height: 1876 },
    darkMobile: { src: "assets/media/how-to-use/ko/type-calc/offensive-coverage-mobile-dark-05a08b15.webp", width: 824, height: 1876 }
  },
  defensiveCoverage: {
    light: { src: "assets/media/how-to-use/ko/type-calc/defensive-coverage-39d69f17.webp", width: 940, height: 809 },
    dark: { src: "assets/media/how-to-use/ko/type-calc/defensive-coverage-dark-a77c6600.webp", width: 940, height: 809 },
    lightMobile: { src: "assets/media/how-to-use/ko/type-calc/defensive-coverage-mobile-746e5873.webp", width: 824, height: 1890 },
    darkMobile: { src: "assets/media/how-to-use/ko/type-calc/defensive-coverage-mobile-dark-dd59c7f1.webp", width: 824, height: 1890 }
  },
  coverageInsights: {
    light: { src: "assets/media/how-to-use/ko/type-calc/coverage-insights-94b7ba28.webp", width: 940, height: 410 },
    dark: { src: "assets/media/how-to-use/ko/type-calc/coverage-insights-dark-8af3acba.webp", width: 940, height: 410 },
    lightMobile: { src: "assets/media/how-to-use/ko/type-calc/coverage-insights-mobile-30ffd1f4.webp", width: 824, height: 1540 },
    darkMobile: { src: "assets/media/how-to-use/ko/type-calc/coverage-insights-mobile-dark-e9b1c2e0.webp", width: 824, height: 1540 }
  }
} satisfies Record<string, HowToUseImage>
