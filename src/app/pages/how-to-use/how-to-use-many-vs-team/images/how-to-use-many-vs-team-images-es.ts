import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const MANY_VS_TEAM_IMAGES = {
  manyVsTeam: {
    light: { src: "assets/media/how-to-use/es/many-vs-team/many-vs-team-f53d7157.webp", width: 1600, height: 1341 },
    dark: { src: "assets/media/how-to-use/es/many-vs-team/many-vs-team-dark-308ffc65.webp", width: 1600, height: 1341 },
    lightMobile: { src: "assets/media/how-to-use/es/many-vs-team/many-vs-team-mobile-e20bd05f.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/es/many-vs-team/many-vs-team-mobile-dark-087869f9.webp", width: 824, height: 1830 }
  },
  combinedAttackers: {
    light: { src: "assets/media/how-to-use/es/many-vs-team/combined-attackers-3d62455e.webp", width: 1600, height: 348 },
    dark: { src: "assets/media/how-to-use/es/many-vs-team/combined-attackers-dark-31841a90.webp", width: 1600, height: 348 },
    lightMobile: { src: "assets/media/how-to-use/es/many-vs-team/combined-attackers-mobile-1bf8a2a7.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/es/many-vs-team/combined-attackers-mobile-dark-5c7f93dd.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
