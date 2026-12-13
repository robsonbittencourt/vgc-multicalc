import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const MANY_VS_TEAM_IMAGES = {
  manyVsTeam: {
    light: { src: "assets/media/how-to-use/fr/many-vs-team/many-vs-team-a8cf4759.webp", width: 1600, height: 1341 },
    dark: { src: "assets/media/how-to-use/fr/many-vs-team/many-vs-team-dark-17cdcf19.webp", width: 1600, height: 1341 },
    lightMobile: { src: "assets/media/how-to-use/fr/many-vs-team/many-vs-team-mobile-72d725d4.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/fr/many-vs-team/many-vs-team-mobile-dark-0521e077.webp", width: 824, height: 1830 }
  },
  combinedAttackers: {
    light: { src: "assets/media/how-to-use/fr/many-vs-team/combined-attackers-9b89a418.webp", width: 1600, height: 348 },
    dark: { src: "assets/media/how-to-use/fr/many-vs-team/combined-attackers-dark-42df45f6.webp", width: 1600, height: 348 },
    lightMobile: { src: "assets/media/how-to-use/fr/many-vs-team/combined-attackers-mobile-9e6a8f80.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/fr/many-vs-team/combined-attackers-mobile-dark-104f36e1.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
