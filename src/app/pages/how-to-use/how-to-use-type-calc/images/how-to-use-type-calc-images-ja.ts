import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TYPE_CALC_IMAGES = {
  matchup: {
    light: { src: "assets/media/how-to-use/ja/type-calc/matchup-b77811c8.webp", width: 940, height: 549 },
    dark: { src: "assets/media/how-to-use/ja/type-calc/matchup-dark-bb2f3cc4.webp", width: 940, height: 549 },
    lightMobile: { src: "assets/media/how-to-use/ja/type-calc/matchup-mobile-ee22a021.webp", width: 824, height: 1144 },
    darkMobile: { src: "assets/media/how-to-use/ja/type-calc/matchup-mobile-dark-4040d2eb.webp", width: 824, height: 1144 }
  },
  offensiveCoverage: {
    light: { src: "assets/media/how-to-use/ja/type-calc/offensive-coverage-59f3c701.webp", width: 940, height: 802 },
    dark: { src: "assets/media/how-to-use/ja/type-calc/offensive-coverage-dark-84420215.webp", width: 940, height: 802 },
    lightMobile: { src: "assets/media/how-to-use/ja/type-calc/offensive-coverage-mobile-2a288762.webp", width: 824, height: 1876 },
    darkMobile: { src: "assets/media/how-to-use/ja/type-calc/offensive-coverage-mobile-dark-d4c4091a.webp", width: 824, height: 1876 }
  },
  defensiveCoverage: {
    light: { src: "assets/media/how-to-use/ja/type-calc/defensive-coverage-9387ee8d.webp", width: 940, height: 809 },
    dark: { src: "assets/media/how-to-use/ja/type-calc/defensive-coverage-dark-4c5afa01.webp", width: 940, height: 809 },
    lightMobile: { src: "assets/media/how-to-use/ja/type-calc/defensive-coverage-mobile-df2cc6e3.webp", width: 824, height: 1890 },
    darkMobile: { src: "assets/media/how-to-use/ja/type-calc/defensive-coverage-mobile-dark-fcf4e383.webp", width: 824, height: 1890 }
  },
  coverageInsights: {
    light: { src: "assets/media/how-to-use/ja/type-calc/coverage-insights-08c90ea4.webp", width: 940, height: 410 },
    dark: { src: "assets/media/how-to-use/ja/type-calc/coverage-insights-dark-66708c99.webp", width: 940, height: 410 },
    lightMobile: { src: "assets/media/how-to-use/ja/type-calc/coverage-insights-mobile-a7f2c84d.webp", width: 824, height: 1540 },
    darkMobile: { src: "assets/media/how-to-use/ja/type-calc/coverage-insights-mobile-dark-41be8909.webp", width: 824, height: 1540 }
  }
} satisfies Record<string, HowToUseImage>
