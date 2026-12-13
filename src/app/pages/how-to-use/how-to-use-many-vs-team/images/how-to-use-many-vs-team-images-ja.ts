import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const MANY_VS_TEAM_IMAGES = {
  manyVsTeam: {
    light: { src: "assets/media/how-to-use/ja/many-vs-team/many-vs-team-975acae3.webp", width: 1600, height: 1375 },
    dark: { src: "assets/media/how-to-use/ja/many-vs-team/many-vs-team-dark-495903a7.webp", width: 1600, height: 1375 },
    lightMobile: { src: "assets/media/how-to-use/ja/many-vs-team/many-vs-team-mobile-0e5a0441.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/ja/many-vs-team/many-vs-team-mobile-dark-729e8a17.webp", width: 824, height: 1830 }
  },
  combinedAttackers: {
    light: { src: "assets/media/how-to-use/ja/many-vs-team/combined-attackers-4b23b767.webp", width: 1600, height: 361 },
    dark: { src: "assets/media/how-to-use/ja/many-vs-team/combined-attackers-dark-2adb938a.webp", width: 1600, height: 361 },
    lightMobile: { src: "assets/media/how-to-use/ja/many-vs-team/combined-attackers-mobile-5eedb2e1.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/ja/many-vs-team/combined-attackers-mobile-dark-33182c45.webp", width: 824, height: 1830 }
  }
} satisfies Record<string, HowToUseImage>
