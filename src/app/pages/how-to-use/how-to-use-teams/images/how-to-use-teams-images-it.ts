import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/it/teams/teams-6c947f67.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/it/teams/teams-dark-ce6e1dd6.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/it/teams/teams-mobile-136b204f.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/it/teams/teams-mobile-dark-533a572d.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/it/teams/copied-opponents-8e97db68.webp", width: 1600, height: 607 },
    dark: { src: "assets/media/how-to-use/it/teams/copied-opponents-dark-646ac183.webp", width: 1600, height: 607 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/it/teams/paste-7931802a.webp", width: 1076, height: 816 },
    dark: { src: "assets/media/how-to-use/it/teams/paste-dark-73d88277.webp", width: 1076, height: 816 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/it/teams/paste-mobile-caae420d.webp", width: 824, height: 1888 },
    dark: { src: "assets/media/how-to-use/it/teams/paste-mobile-dark-2764dad4.webp", width: 824, height: 1888 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/it/teams/copied-opponents-mobile-10857824.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/it/teams/copied-opponents-mobile-dark-de2c7dbc.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
