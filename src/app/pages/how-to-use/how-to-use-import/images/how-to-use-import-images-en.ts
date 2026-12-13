import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const IMPORT_IMAGES = {
  importModal: {
    light: { src: "assets/media/how-to-use/en/import/import-modal-8e9e420c.webp", width: 458, height: 544 },
    dark: { src: "assets/media/how-to-use/en/import/import-modal-dark-ed56af97.webp", width: 458, height: 544 },
    lightMobile: { src: "assets/media/how-to-use/en/import/import-modal-mobile-36abd41b.webp", width: 760, height: 1084 },
    darkMobile: { src: "assets/media/how-to-use/en/import/import-modal-mobile-dark-06736a84.webp", width: 760, height: 1084 }
  },
  buildActions: {
    light: { src: "assets/media/how-to-use/en/import/build-actions-901b4162.webp", width: 940, height: 52 },
    dark: { src: "assets/media/how-to-use/en/import/build-actions-dark-3933b084.webp", width: 940, height: 52 },
    lightMobile: { src: "assets/media/how-to-use/en/import/build-actions-mobile-14cb90b8.webp", width: 824, height: 106 },
    darkMobile: { src: "assets/media/how-to-use/en/import/build-actions-mobile-dark-74a5697c.webp", width: 824, height: 106 }
  },
  teamsWidget: {
    light: { src: "assets/media/how-to-use/en/import/teams-widget-d6ce286e.webp", width: 940, height: 316 },
    dark: { src: "assets/media/how-to-use/en/import/teams-widget-dark-373a517f.webp", width: 940, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/en/import/teams-widget-mobile-7d9ad6ff.webp", width: 824, height: 684 },
    darkMobile: { src: "assets/media/how-to-use/en/import/teams-widget-mobile-dark-ad69947e.webp", width: 824, height: 684 }
  },
  opponentsHeader: {
    light: { src: "assets/media/how-to-use/en/import/opponents-header-a6ab5559.webp", width: 940, height: 103 },
    dark: { src: "assets/media/how-to-use/en/import/opponents-header-dark-cabe63b5.webp", width: 940, height: 103 },
    lightMobile: { src: "assets/media/how-to-use/en/import/opponents-header-mobile-4b766f23.webp", width: 824, height: 972 },
    darkMobile: { src: "assets/media/how-to-use/en/import/opponents-header-mobile-dark-51f1f920.webp", width: 824, height: 972 }
  }
} satisfies Record<string, HowToUseImage>
