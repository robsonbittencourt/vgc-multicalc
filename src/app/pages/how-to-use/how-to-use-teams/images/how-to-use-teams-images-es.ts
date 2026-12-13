import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/es/teams/teams-a77e5159.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/es/teams/teams-dark-b800ed69.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/es/teams/teams-mobile-b81d6727.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/es/teams/teams-mobile-dark-5f8b7b16.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/es/teams/copied-opponents-942b0991.webp", width: 1600, height: 607 },
    dark: { src: "assets/media/how-to-use/es/teams/copied-opponents-dark-e15e8b5d.webp", width: 1600, height: 607 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/es/teams/paste-c48a3f67.webp", width: 1076, height: 816 },
    dark: { src: "assets/media/how-to-use/es/teams/paste-dark-09b20d8c.webp", width: 1076, height: 816 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/es/teams/paste-mobile-61da004d.webp", width: 824, height: 1916 },
    dark: { src: "assets/media/how-to-use/es/teams/paste-mobile-dark-c0088f92.webp", width: 824, height: 1916 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/es/teams/copied-opponents-mobile-9e9b8492.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/es/teams/copied-opponents-mobile-dark-af30b8e5.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
