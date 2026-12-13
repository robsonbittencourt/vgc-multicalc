import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const MANY_VS_TEAM_IMAGES = {
  manyVsTeam: {
    light: { src: "assets/media/how-to-use/de/many-vs-team/many-vs-team-9a45f0fd.webp", width: 1600, height: 1341 },
    dark: { src: "assets/media/how-to-use/de/many-vs-team/many-vs-team-dark-039d4fed.webp", width: 1600, height: 1341 },
    lightMobile: { src: "assets/media/how-to-use/de/many-vs-team/many-vs-team-mobile-1c418f24.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/de/many-vs-team/many-vs-team-mobile-dark-42354e65.webp", width: 824, height: 1830 }
  },
  combinedAttackers: {
    light: { src: "assets/media/how-to-use/de/many-vs-team/combined-attackers-a01fd2ee.webp", width: 1600, height: 348 },
    dark: { src: "assets/media/how-to-use/de/many-vs-team/combined-attackers-dark-d627bf20.webp", width: 1600, height: 348 },
    lightMobile: { src: "assets/media/how-to-use/de/many-vs-team/combined-attackers-mobile-b790b8fc.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/de/many-vs-team/combined-attackers-mobile-dark-aeb95089.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
