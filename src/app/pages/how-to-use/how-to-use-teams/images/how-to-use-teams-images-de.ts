import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/de/teams/teams-f3786c0a.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/de/teams/teams-dark-df5a2b65.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/de/teams/teams-mobile-2728484f.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/de/teams/teams-mobile-dark-afa9a24d.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/de/teams/copied-opponents-fa9ab1e6.webp", width: 1600, height: 607 },
    dark: { src: "assets/media/how-to-use/de/teams/copied-opponents-dark-e828cabd.webp", width: 1600, height: 607 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/de/teams/paste-bdfe07cc.webp", width: 1076, height: 816 },
    dark: { src: "assets/media/how-to-use/de/teams/paste-dark-a462ab11.webp", width: 1076, height: 816 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/de/teams/paste-mobile-2268726c.webp", width: 824, height: 1916 },
    dark: { src: "assets/media/how-to-use/de/teams/paste-mobile-dark-0d0e4098.webp", width: 824, height: 1916 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/de/teams/copied-opponents-mobile-b04e3074.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/de/teams/copied-opponents-mobile-dark-095148de.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
