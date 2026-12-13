import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const IMPORT_IMAGES = {
  importModal: {
    light: { src: "assets/media/how-to-use/it/import/import-modal-d8e17098.webp", width: 458, height: 544 },
    dark: { src: "assets/media/how-to-use/it/import/import-modal-dark-7bcfa2f2.webp", width: 458, height: 544 },
    lightMobile: { src: "assets/media/how-to-use/it/import/import-modal-mobile-2882297d.webp", width: 760, height: 1084 },
    darkMobile: { src: "assets/media/how-to-use/it/import/import-modal-mobile-dark-8ceb2a8c.webp", width: 760, height: 1084 }
  },
  buildActions: {
    light: { src: "assets/media/how-to-use/it/import/build-actions-8661af4b.webp", width: 940, height: 52 },
    dark: { src: "assets/media/how-to-use/it/import/build-actions-dark-003c37f9.webp", width: 940, height: 52 },
    lightMobile: { src: "assets/media/how-to-use/it/import/build-actions-mobile-7173112f.webp", width: 824, height: 106 },
    darkMobile: { src: "assets/media/how-to-use/it/import/build-actions-mobile-dark-d93cbafa.webp", width: 824, height: 106 }
  },
  teamsWidget: {
    light: { src: "assets/media/how-to-use/it/import/teams-widget-ef0650dd.webp", width: 940, height: 316 },
    dark: { src: "assets/media/how-to-use/it/import/teams-widget-dark-6a51a942.webp", width: 940, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/it/import/teams-widget-mobile-19a338dc.webp", width: 824, height: 684 },
    darkMobile: { src: "assets/media/how-to-use/it/import/teams-widget-mobile-dark-d8326a19.webp", width: 824, height: 684 }
  },
  opponentsHeader: {
    light: { src: "assets/media/how-to-use/it/import/opponents-header-85a6142d.webp", width: 940, height: 103 },
    dark: { src: "assets/media/how-to-use/it/import/opponents-header-dark-a6f4b54c.webp", width: 940, height: 103 },
    lightMobile: { src: "assets/media/how-to-use/it/import/opponents-header-mobile-eb16520f.webp", width: 824, height: 972 },
    darkMobile: { src: "assets/media/how-to-use/it/import/opponents-header-mobile-dark-8fe46a6d.webp", width: 824, height: 972 }
  }
} satisfies Record<string, HowToUseImage>
