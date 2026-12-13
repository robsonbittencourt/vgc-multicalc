import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const MANY_VS_TEAM_IMAGES = {
  manyVsTeam: {
    light: { src: "assets/media/how-to-use/en/many-vs-team/many-vs-team-64879b97.webp", width: 1600, height: 1341 },
    dark: { src: "assets/media/how-to-use/en/many-vs-team/many-vs-team-dark-32956b7a.webp", width: 1600, height: 1341 },
    lightMobile: { src: "assets/media/how-to-use/en/many-vs-team/many-vs-team-mobile-8ff465cb.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/en/many-vs-team/many-vs-team-mobile-dark-f749af9b.webp", width: 824, height: 1830 }
  },
  combinedAttackers: {
    light: { src: "assets/media/how-to-use/en/many-vs-team/combined-attackers-a8c143d9.webp", width: 1600, height: 348 },
    dark: { src: "assets/media/how-to-use/en/many-vs-team/combined-attackers-dark-2dbb682f.webp", width: 1600, height: 348 },
    lightMobile: { src: "assets/media/how-to-use/en/many-vs-team/combined-attackers-mobile-2fec34dc.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/en/many-vs-team/combined-attackers-mobile-dark-15c72800.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
