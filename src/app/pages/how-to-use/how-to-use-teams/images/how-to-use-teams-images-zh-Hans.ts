import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/zh-Hans/teams/teams-07022cb7.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/zh-Hans/teams/teams-dark-20ed0153.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/teams/teams-mobile-b995977c.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/teams/teams-mobile-dark-2100f14b.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/zh-Hans/teams/copied-opponents-33075406.webp", width: 1600, height: 633 },
    dark: { src: "assets/media/how-to-use/zh-Hans/teams/copied-opponents-dark-62a0021b.webp", width: 1600, height: 633 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/zh-Hans/teams/paste-28e0c024.webp", width: 1076, height: 806 },
    dark: { src: "assets/media/how-to-use/zh-Hans/teams/paste-dark-dc004408.webp", width: 1076, height: 806 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/zh-Hans/teams/paste-mobile-5b48952d.webp", width: 824, height: 2100 },
    dark: { src: "assets/media/how-to-use/zh-Hans/teams/paste-mobile-dark-6e1bcae2.webp", width: 824, height: 2100 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/zh-Hans/teams/copied-opponents-mobile-e092bf60.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/zh-Hans/teams/copied-opponents-mobile-dark-52177cc0.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
