import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAM_VS_MANY_IMAGES = {
  teamVsMany: {
    light: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/team-vs-many-35cd0f56.webp", width: 1600, height: 1375 },
    dark: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/team-vs-many-dark-6cf9bed2.webp", width: 1600, height: 1375 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/team-vs-many-mobile-1a3675da.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/team-vs-many-mobile-dark-26afbc39.webp", width: 824, height: 1830 }
  },
  combinedDamage: {
    light: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/combined-damage-05bba826.webp", width: 1600, height: 379 },
    dark: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/combined-damage-dark-1eb01354.webp", width: 1600, height: 379 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/combined-damage-mobile-84c14a8b.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/combined-damage-mobile-dark-72a95707.webp", width: 824, height: 1830 }
  },
  dense: {
    light: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/dense-595ebf69.webp", width: 1600, height: 976 },
    dark: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/dense-dark-f6d55b9b.webp", width: 1600, height: 976 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/dense-mobile-c6acb082.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/dense-mobile-dark-efff61c1.webp", width: 824, height: 1830 }
  },
  sideBySide: {
    light: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/side-by-side-3db9be70.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/zh-Hans/team-vs-many/side-by-side-dark-cce807fa.webp", width: 1600, height: 900 }
  }
} satisfies Record<string, HowToUseImage>
