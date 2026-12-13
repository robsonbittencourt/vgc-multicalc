import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const TEAMS_IMAGES = {
  teams: {
    light: { src: "assets/media/how-to-use/en/teams/teams-3b77d011.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/en/teams/teams-dark-b079474e.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/en/teams/teams-mobile-eadb7cee.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/en/teams/teams-mobile-dark-192407b3.webp", width: 824, height: 1830 }
  },
  copiedOpponents: {
    light: { src: "assets/media/how-to-use/en/teams/copied-opponents-f3540e54.webp", width: 1600, height: 607 },
    dark: { src: "assets/media/how-to-use/en/teams/copied-opponents-dark-b2951686.webp", width: 1600, height: 607 }
  },
  paste: {
    light: { src: "assets/media/how-to-use/en/teams/paste-028b729a.webp", width: 1076, height: 816 },
    dark: { src: "assets/media/how-to-use/en/teams/paste-dark-1f486713.webp", width: 1076, height: 816 }
  },
  pasteMobile: {
    light: { src: "assets/media/how-to-use/en/teams/paste-mobile-fe3f8013.webp", width: 824, height: 1888 },
    dark: { src: "assets/media/how-to-use/en/teams/paste-mobile-dark-1fd1d288.webp", width: 824, height: 1888 }
  },
  copiedOpponentsMobile: {
    light: { src: "assets/media/how-to-use/en/teams/copied-opponents-mobile-11a15960.webp", width: 824, height: 1830 },
    dark: { src: "assets/media/how-to-use/en/teams/copied-opponents-mobile-dark-28de9c27.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
