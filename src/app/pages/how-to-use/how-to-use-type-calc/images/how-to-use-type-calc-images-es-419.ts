import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TYPE_CALC_IMAGES = {
  matchup: {
    light: { src: "assets/media/how-to-use/es/type-calc/matchup-b0f63986.webp", width: 940, height: 549 },
    dark: { src: "assets/media/how-to-use/es/type-calc/matchup-dark-8284d92c.webp", width: 940, height: 549 },
    lightMobile: { src: "assets/media/how-to-use/es/type-calc/matchup-mobile-db25d9f1.webp", width: 824, height: 1144 },
    darkMobile: { src: "assets/media/how-to-use/es/type-calc/matchup-mobile-dark-b709e111.webp", width: 824, height: 1144 }
  },
  offensiveCoverage: {
    light: { src: "assets/media/how-to-use/es-419/type-calc/offensive-coverage-6ea632b6.webp", width: 940, height: 766 },
    dark: { src: "assets/media/how-to-use/es-419/type-calc/offensive-coverage-dark-499025b2.webp", width: 940, height: 766 },
    lightMobile: { src: "assets/media/how-to-use/es-419/type-calc/offensive-coverage-mobile-aeb56c52.webp", width: 824, height: 1732 },
    darkMobile: { src: "assets/media/how-to-use/es-419/type-calc/offensive-coverage-mobile-dark-f2ee3c65.webp", width: 824, height: 1732 }
  },
  defensiveCoverage: {
    light: { src: "assets/media/how-to-use/es-419/type-calc/defensive-coverage-4c6f5bf8.webp", width: 940, height: 773 },
    dark: { src: "assets/media/how-to-use/es-419/type-calc/defensive-coverage-dark-bfbc374a.webp", width: 940, height: 773 },
    lightMobile: { src: "assets/media/how-to-use/es-419/type-calc/defensive-coverage-mobile-8c315f31.webp", width: 824, height: 1746 },
    darkMobile: { src: "assets/media/how-to-use/es-419/type-calc/defensive-coverage-mobile-dark-4dbadc0d.webp", width: 824, height: 1746 }
  },
  coverageInsights: {
    light: { src: "assets/media/how-to-use/es/type-calc/coverage-insights-ab17c475.webp", width: 940, height: 405 },
    dark: { src: "assets/media/how-to-use/es/type-calc/coverage-insights-dark-549b64c5.webp", width: 940, height: 405 },
    lightMobile: { src: "assets/media/how-to-use/es/type-calc/coverage-insights-mobile-e5dc6be6.webp", width: 824, height: 1540 },
    darkMobile: { src: "assets/media/how-to-use/es/type-calc/coverage-insights-mobile-dark-34e3c8b6.webp", width: 824, height: 1540 }
  }
} satisfies Record<string, HowToUseImage>
