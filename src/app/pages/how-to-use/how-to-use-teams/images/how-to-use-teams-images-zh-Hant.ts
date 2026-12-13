import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/zh-Hant/teams/teams-6285b0cc.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/zh-Hant/teams/teams-dark-fe44b9a5.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hant/teams/teams-mobile-43effc9d.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hant/teams/teams-mobile-dark-fb7083b7.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/zh-Hant/teams/copied-opponents-cd4d2cb5.webp", width: 1600, height: 633 },
    dark: { src: "assets/media/how-to-use/zh-Hant/teams/copied-opponents-dark-fc625f7a.webp", width: 1600, height: 633 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/zh-Hant/teams/paste-2f728fc4.webp", width: 1076, height: 806 },
    dark: { src: "assets/media/how-to-use/zh-Hant/teams/paste-dark-bfc236cd.webp", width: 1076, height: 806 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/zh-Hant/teams/paste-mobile-e4e8d8dc.webp", width: 824, height: 2100 },
    dark: { src: "assets/media/how-to-use/zh-Hant/teams/paste-mobile-dark-7c2adb27.webp", width: 824, height: 2100 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/zh-Hant/teams/copied-opponents-mobile-3fe316b4.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/zh-Hant/teams/copied-opponents-mobile-dark-732548f0.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
