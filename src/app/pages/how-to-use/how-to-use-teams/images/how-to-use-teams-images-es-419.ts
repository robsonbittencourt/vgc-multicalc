import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/es-419/teams/teams-20d121c0.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/es-419/teams/teams-dark-c8a6de0f.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/es/teams/teams-mobile-b81d6727.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/es/teams/teams-mobile-dark-5f8b7b16.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/es-419/teams/copied-opponents-9de6fc7f.webp", width: 1600, height: 644 },
    dark: { src: "assets/media/how-to-use/es-419/teams/copied-opponents-dark-c134aada.webp", width: 1600, height: 644 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/es-419/teams/paste-82776b18.webp", width: 1076, height: 816 },
    dark: { src: "assets/media/how-to-use/es-419/teams/paste-dark-5c0247b9.webp", width: 1076, height: 816 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/es-419/teams/paste-mobile-7306c7eb.webp", width: 824, height: 1916 },
    dark: { src: "assets/media/how-to-use/es-419/teams/paste-mobile-dark-47c17792.webp", width: 824, height: 1916 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/es-419/teams/copied-opponents-mobile-b5068656.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/es-419/teams/copied-opponents-mobile-dark-0b4bfaf1.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
