import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const MANY_VS_TEAM_IMAGES = {
  manyVsTeam: {
    light: { src: "assets/media/how-to-use/it/many-vs-team/many-vs-team-263d6234.webp", width: 1600, height: 1341 },
    dark: { src: "assets/media/how-to-use/it/many-vs-team/many-vs-team-dark-d0e3660d.webp", width: 1600, height: 1341 },
    lightMobile: { src: "assets/media/how-to-use/it/many-vs-team/many-vs-team-mobile-702ff907.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/it/many-vs-team/many-vs-team-mobile-dark-4bbf21c2.webp", width: 824, height: 1830 }
  },
  combinedAttackers: {
    light: { src: "assets/media/how-to-use/it/many-vs-team/combined-attackers-7990fd57.webp", width: 1600, height: 348 },
    dark: { src: "assets/media/how-to-use/it/many-vs-team/combined-attackers-dark-f1fd4d44.webp", width: 1600, height: 348 },
    lightMobile: { src: "assets/media/how-to-use/it/many-vs-team/combined-attackers-mobile-1d0fba2b.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/it/many-vs-team/combined-attackers-mobile-dark-11253ea6.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
