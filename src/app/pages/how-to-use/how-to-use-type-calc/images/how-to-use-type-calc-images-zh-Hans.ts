import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TYPE_CALC_IMAGES = {
  matchup: {
    light: { src: "assets/media/how-to-use/zh-Hans/type-calc/matchup-e36ed0c5.webp", width: 940, height: 549 },
    dark: { src: "assets/media/how-to-use/zh-Hans/type-calc/matchup-dark-05a6a1f9.webp", width: 940, height: 549 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/type-calc/matchup-mobile-e7f3efbb.webp", width: 824, height: 1144 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/type-calc/matchup-mobile-dark-398c0064.webp", width: 824, height: 1144 }
  },
  offensiveCoverage: {
    light: { src: "assets/media/how-to-use/zh-Hans/type-calc/offensive-coverage-5320621a.webp", width: 940, height: 802 },
    dark: { src: "assets/media/how-to-use/zh-Hans/type-calc/offensive-coverage-dark-c1fb5419.webp", width: 940, height: 802 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/type-calc/offensive-coverage-mobile-9433b932.webp", width: 824, height: 1876 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/type-calc/offensive-coverage-mobile-dark-9c4f8e0d.webp", width: 824, height: 1876 }
  },
  defensiveCoverage: {
    light: { src: "assets/media/how-to-use/zh-Hans/type-calc/defensive-coverage-282b958b.webp", width: 940, height: 809 },
    dark: { src: "assets/media/how-to-use/zh-Hans/type-calc/defensive-coverage-dark-73ab8d3e.webp", width: 940, height: 809 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/type-calc/defensive-coverage-mobile-d3898186.webp", width: 824, height: 1890 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/type-calc/defensive-coverage-mobile-dark-9b043a60.webp", width: 824, height: 1890 }
  },
  coverageInsights: {
    light: { src: "assets/media/how-to-use/zh-Hans/type-calc/coverage-insights-356f7e63.webp", width: 940, height: 410 },
    dark: { src: "assets/media/how-to-use/zh-Hans/type-calc/coverage-insights-dark-66956dcd.webp", width: 940, height: 410 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/type-calc/coverage-insights-mobile-b2a0def0.webp", width: 824, height: 1540 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/type-calc/coverage-insights-mobile-dark-d614e3d0.webp", width: 824, height: 1540 }
  }
} satisfies Record<string, HowToUseImage>
