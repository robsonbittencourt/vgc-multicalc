import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/pt-BR/teams/teams-269ec58c.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/pt-BR/teams/teams-dark-c96b022f.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/teams/teams-mobile-14ec71d6.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/teams/teams-mobile-dark-aced94ea.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/pt-BR/teams/copied-opponents-9f752030.webp", width: 1600, height: 607 },
    dark: { src: "assets/media/how-to-use/pt-BR/teams/copied-opponents-dark-31d51935.webp", width: 1600, height: 607 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/pt-BR/teams/paste-cfff9514.webp", width: 1076, height: 816 },
    dark: { src: "assets/media/how-to-use/pt-BR/teams/paste-dark-341a4ba8.webp", width: 1076, height: 816 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/pt-BR/teams/paste-mobile-224de32b.webp", width: 824, height: 1888 },
    dark: { src: "assets/media/how-to-use/pt-BR/teams/paste-mobile-dark-3b0a77b4.webp", width: 824, height: 1888 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/pt-BR/teams/copied-opponents-mobile-fd4e6cb9.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/pt-BR/teams/copied-opponents-mobile-dark-686967b1.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
