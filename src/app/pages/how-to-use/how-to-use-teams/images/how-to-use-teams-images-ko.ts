import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/ko/teams/teams-02142077.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/ko/teams/teams-dark-f2ea2456.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/ko/teams/teams-mobile-8f33bd39.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/ko/teams/teams-mobile-dark-74908be0.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/ko/teams/copied-opponents-bdff974e.webp", width: 1600, height: 633 },
    dark: { src: "assets/media/how-to-use/ko/teams/copied-opponents-dark-47a89e75.webp", width: 1600, height: 633 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/ko/teams/paste-90b361b4.webp", width: 1076, height: 806 },
    dark: { src: "assets/media/how-to-use/ko/teams/paste-dark-9c80f035.webp", width: 1076, height: 806 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/ko/teams/paste-mobile-fc0b43c6.webp", width: 824, height: 2100 },
    dark: { src: "assets/media/how-to-use/ko/teams/paste-mobile-dark-31994f83.webp", width: 824, height: 2100 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/ko/teams/copied-opponents-mobile-1fff2a8b.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/ko/teams/copied-opponents-mobile-dark-c55d6bef.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
