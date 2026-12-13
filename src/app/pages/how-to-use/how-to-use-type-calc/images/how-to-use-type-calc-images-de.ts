import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TYPE_CALC_IMAGES = {
  matchup: {
    light: { src: "assets/media/how-to-use/de/type-calc/matchup-147ca835.webp", width: 940, height: 549 },
    dark: { src: "assets/media/how-to-use/de/type-calc/matchup-dark-4307b7f0.webp", width: 940, height: 549 },
    lightMobile: { src: "assets/media/how-to-use/de/type-calc/matchup-mobile-a8b08fa0.webp", width: 824, height: 1144 },
    darkMobile: { src: "assets/media/how-to-use/de/type-calc/matchup-mobile-dark-daffa05f.webp", width: 824, height: 1144 }
  },
  offensiveCoverage: {
    light: { src: "assets/media/how-to-use/de/type-calc/offensive-coverage-bcff9435.webp", width: 940, height: 766 },
    dark: { src: "assets/media/how-to-use/de/type-calc/offensive-coverage-dark-3359e575.webp", width: 940, height: 766 },
    lightMobile: { src: "assets/media/how-to-use/de/type-calc/offensive-coverage-mobile-f367c16c.webp", width: 824, height: 1732 },
    darkMobile: { src: "assets/media/how-to-use/de/type-calc/offensive-coverage-mobile-dark-299b83a8.webp", width: 824, height: 1732 }
  },
  defensiveCoverage: {
    light: { src: "assets/media/how-to-use/de/type-calc/defensive-coverage-bc12c3d4.webp", width: 940, height: 773 },
    dark: { src: "assets/media/how-to-use/de/type-calc/defensive-coverage-dark-4f3cf30a.webp", width: 940, height: 773 },
    lightMobile: { src: "assets/media/how-to-use/de/type-calc/defensive-coverage-mobile-07242c52.webp", width: 824, height: 1746 },
    darkMobile: { src: "assets/media/how-to-use/de/type-calc/defensive-coverage-mobile-dark-ad17d7b7.webp", width: 824, height: 1746 }
  },
  coverageInsights: {
    light: { src: "assets/media/how-to-use/de/type-calc/coverage-insights-77f14229.webp", width: 940, height: 405 },
    dark: { src: "assets/media/how-to-use/de/type-calc/coverage-insights-dark-af1d315f.webp", width: 940, height: 405 },
    lightMobile: { src: "assets/media/how-to-use/de/type-calc/coverage-insights-mobile-224877da.webp", width: 824, height: 1540 },
    darkMobile: { src: "assets/media/how-to-use/de/type-calc/coverage-insights-mobile-dark-e2c07052.webp", width: 824, height: 1540 }
  }
} satisfies Record<string, HowToUseImage>
