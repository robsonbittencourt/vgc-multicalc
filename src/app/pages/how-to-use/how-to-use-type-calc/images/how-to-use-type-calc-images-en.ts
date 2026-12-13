import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TYPE_CALC_IMAGES = {
  matchup: {
    light: { src: "assets/media/how-to-use/en/type-calc/matchup-c6225d27.webp", width: 940, height: 549 },
    dark: { src: "assets/media/how-to-use/en/type-calc/matchup-dark-bc85ed6a.webp", width: 940, height: 549 },
    lightMobile: { src: "assets/media/how-to-use/en/type-calc/matchup-mobile-459e9b02.webp", width: 824, height: 1144 },
    darkMobile: { src: "assets/media/how-to-use/en/type-calc/matchup-mobile-dark-57a5191c.webp", width: 824, height: 1144 }
  },
  offensiveCoverage: {
    light: { src: "assets/media/how-to-use/en/type-calc/offensive-coverage-556c5988.webp", width: 940, height: 766 },
    dark: { src: "assets/media/how-to-use/en/type-calc/offensive-coverage-dark-4633b0e2.webp", width: 940, height: 766 },
    lightMobile: { src: "assets/media/how-to-use/en/type-calc/offensive-coverage-mobile-ef59bd61.webp", width: 824, height: 1732 },
    darkMobile: { src: "assets/media/how-to-use/en/type-calc/offensive-coverage-mobile-dark-13aed875.webp", width: 824, height: 1732 }
  },
  defensiveCoverage: {
    light: { src: "assets/media/how-to-use/en/type-calc/defensive-coverage-4b277bd2.webp", width: 940, height: 773 },
    dark: { src: "assets/media/how-to-use/en/type-calc/defensive-coverage-dark-a6841180.webp", width: 940, height: 773 },
    lightMobile: { src: "assets/media/how-to-use/en/type-calc/defensive-coverage-mobile-690f7e83.webp", width: 824, height: 1746 },
    darkMobile: { src: "assets/media/how-to-use/en/type-calc/defensive-coverage-mobile-dark-e3a03709.webp", width: 824, height: 1746 }
  },
  coverageInsights: {
    light: { src: "assets/media/how-to-use/en/type-calc/coverage-insights-250bc9e9.webp", width: 940, height: 405 },
    dark: { src: "assets/media/how-to-use/en/type-calc/coverage-insights-dark-13b5e058.webp", width: 940, height: 405 },
    lightMobile: { src: "assets/media/how-to-use/en/type-calc/coverage-insights-mobile-995fdb92.webp", width: 824, height: 1540 },
    darkMobile: { src: "assets/media/how-to-use/en/type-calc/coverage-insights-mobile-dark-64d1981b.webp", width: 824, height: 1540 }
  }
} satisfies Record<string, HowToUseImage>
