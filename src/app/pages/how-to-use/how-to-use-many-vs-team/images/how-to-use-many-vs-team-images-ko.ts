import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const MANY_VS_TEAM_IMAGES = {
  manyVsTeam: {
    light: { src: "assets/media/how-to-use/ko/many-vs-team/many-vs-team-d898d75b.webp", width: 1600, height: 1375 },
    dark: { src: "assets/media/how-to-use/ko/many-vs-team/many-vs-team-dark-78b82c18.webp", width: 1600, height: 1375 },
    lightMobile: { src: "assets/media/how-to-use/ko/many-vs-team/many-vs-team-mobile-4536c8c1.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/ko/many-vs-team/many-vs-team-mobile-dark-f4ca6393.webp", width: 824, height: 1830 }
  },
  combinedAttackers: {
    light: { src: "assets/media/how-to-use/ko/many-vs-team/combined-attackers-4e377355.webp", width: 1600, height: 361 },
    dark: { src: "assets/media/how-to-use/ko/many-vs-team/combined-attackers-dark-795b0984.webp", width: 1600, height: 361 },
    lightMobile: { src: "assets/media/how-to-use/ko/many-vs-team/combined-attackers-mobile-03ad0bd8.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/ko/many-vs-team/combined-attackers-mobile-dark-680ff8d7.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
