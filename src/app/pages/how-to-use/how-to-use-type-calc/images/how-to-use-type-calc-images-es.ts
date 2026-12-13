import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TYPE_CALC_IMAGES = {
  matchup: {
    light: { src: "assets/media/how-to-use/es/type-calc/matchup-b0f63986.webp", width: 940, height: 549 },
    dark: { src: "assets/media/how-to-use/es/type-calc/matchup-dark-8284d92c.webp", width: 940, height: 549 },
    lightMobile: { src: "assets/media/how-to-use/es/type-calc/matchup-mobile-db25d9f1.webp", width: 824, height: 1144 },
    darkMobile: { src: "assets/media/how-to-use/es/type-calc/matchup-mobile-dark-b709e111.webp", width: 824, height: 1144 }
  },
  offensiveCoverage: {
    light: { src: "assets/media/how-to-use/es/type-calc/offensive-coverage-707988c7.webp", width: 940, height: 766 },
    dark: { src: "assets/media/how-to-use/es/type-calc/offensive-coverage-dark-336c5bc2.webp", width: 940, height: 766 },
    lightMobile: { src: "assets/media/how-to-use/es/type-calc/offensive-coverage-mobile-bcb3a558.webp", width: 824, height: 1732 },
    darkMobile: { src: "assets/media/how-to-use/es/type-calc/offensive-coverage-mobile-dark-002e6487.webp", width: 824, height: 1732 }
  },
  defensiveCoverage: {
    light: { src: "assets/media/how-to-use/es/type-calc/defensive-coverage-e526c8b8.webp", width: 940, height: 773 },
    dark: { src: "assets/media/how-to-use/es/type-calc/defensive-coverage-dark-d0f9a21f.webp", width: 940, height: 773 },
    lightMobile: { src: "assets/media/how-to-use/es/type-calc/defensive-coverage-mobile-d83148e2.webp", width: 824, height: 1746 },
    darkMobile: { src: "assets/media/how-to-use/es/type-calc/defensive-coverage-mobile-dark-a4cc9854.webp", width: 824, height: 1746 }
  },
  coverageInsights: {
    light: { src: "assets/media/how-to-use/es/type-calc/coverage-insights-ab17c475.webp", width: 940, height: 405 },
    dark: { src: "assets/media/how-to-use/es/type-calc/coverage-insights-dark-549b64c5.webp", width: 940, height: 405 },
    lightMobile: { src: "assets/media/how-to-use/es/type-calc/coverage-insights-mobile-e5dc6be6.webp", width: 824, height: 1540 },
    darkMobile: { src: "assets/media/how-to-use/es/type-calc/coverage-insights-mobile-dark-34e3c8b6.webp", width: 824, height: 1540 }
  }
} satisfies Record<string, HowToUseImage>
