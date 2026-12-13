import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/fr/teams/teams-9563aec6.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/fr/teams/teams-dark-dd14ee3f.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/fr/teams/teams-mobile-541fddfa.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/fr/teams/teams-mobile-dark-bb4e292b.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/fr/teams/copied-opponents-40f37def.webp", width: 1600, height: 607 },
    dark: { src: "assets/media/how-to-use/fr/teams/copied-opponents-dark-ccb6ec1e.webp", width: 1600, height: 607 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/fr/teams/paste-c23713c9.webp", width: 1076, height: 834 },
    dark: { src: "assets/media/how-to-use/fr/teams/paste-dark-267b4cd6.webp", width: 1076, height: 834 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/fr/teams/paste-mobile-0db927ab.webp", width: 824, height: 1916 },
    dark: { src: "assets/media/how-to-use/fr/teams/paste-mobile-dark-78214966.webp", width: 824, height: 1916 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/fr/teams/copied-opponents-mobile-65d68c31.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/fr/teams/copied-opponents-mobile-dark-b4c0bf1f.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
