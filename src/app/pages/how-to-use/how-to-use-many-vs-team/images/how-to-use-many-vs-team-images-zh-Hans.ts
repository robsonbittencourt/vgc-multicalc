import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const MANY_VS_TEAM_IMAGES = {
  manyVsTeam: {
    light: { src: "assets/media/how-to-use/zh-Hans/many-vs-team/many-vs-team-a5c241fb.webp", width: 1600, height: 1375 },
    dark: { src: "assets/media/how-to-use/zh-Hans/many-vs-team/many-vs-team-dark-26f83697.webp", width: 1600, height: 1375 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/many-vs-team/many-vs-team-mobile-29a6c3d9.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/many-vs-team/many-vs-team-mobile-dark-73ae0ede.webp", width: 824, height: 1830 }
  },
  combinedAttackers: {
    light: { src: "assets/media/how-to-use/zh-Hans/many-vs-team/combined-attackers-8007aff0.webp", width: 1600, height: 361 },
    dark: { src: "assets/media/how-to-use/zh-Hans/many-vs-team/combined-attackers-dark-cfa06b27.webp", width: 1600, height: 361 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/many-vs-team/combined-attackers-mobile-eb29b318.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/many-vs-team/combined-attackers-mobile-dark-945ad4d5.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
