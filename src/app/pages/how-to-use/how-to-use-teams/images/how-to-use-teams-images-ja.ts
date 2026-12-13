import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/ja/teams/teams-b05c43f0.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/ja/teams/teams-dark-f99099f1.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/ja/teams/teams-mobile-f043f413.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/ja/teams/teams-mobile-dark-bff80cb3.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/ja/teams/copied-opponents-521c2b83.webp", width: 1600, height: 633 },
    dark: { src: "assets/media/how-to-use/ja/teams/copied-opponents-dark-ba9496d0.webp", width: 1600, height: 633 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/ja/teams/paste-4ea5b5cc.webp", width: 1076, height: 855 },
    dark: { src: "assets/media/how-to-use/ja/teams/paste-dark-9a075c2a.webp", width: 1076, height: 855 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/ja/teams/paste-mobile-3d22f561.webp", width: 824, height: 2100 },
    dark: { src: "assets/media/how-to-use/ja/teams/paste-mobile-dark-f30c0b6a.webp", width: 824, height: 2100 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/ja/teams/copied-opponents-mobile-4f767394.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/ja/teams/copied-opponents-mobile-dark-67d32aa5.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
