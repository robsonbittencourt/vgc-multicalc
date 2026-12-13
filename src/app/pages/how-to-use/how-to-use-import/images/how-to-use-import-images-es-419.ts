import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const IMPORT_IMAGES = {
  importModal: {
    light: { src: "assets/media/how-to-use/es/import/import-modal-fa74083d.webp", width: 458, height: 544 },
    dark: { src: "assets/media/how-to-use/es/import/import-modal-dark-086192c9.webp", width: 458, height: 544 },
    lightMobile: { src: "assets/media/how-to-use/es/import/import-modal-mobile-2ece4943.webp", width: 760, height: 1084 },
    darkMobile: { src: "assets/media/how-to-use/es/import/import-modal-mobile-dark-8b833686.webp", width: 760, height: 1084 }
  },
  buildActions: {
    light: { src: "assets/media/how-to-use/es/import/build-actions-70bd4a10.webp", width: 940, height: 52 },
    dark: { src: "assets/media/how-to-use/es/import/build-actions-dark-6b330005.webp", width: 940, height: 52 },
    lightMobile: { src: "assets/media/how-to-use/es-419/import/build-actions-mobile-948cd8c0.webp", width: 824, height: 106 },
    darkMobile: { src: "assets/media/how-to-use/es-419/import/build-actions-mobile-dark-8469e74e.webp", width: 824, height: 106 }
  },
  teamsWidget: {
    light: { src: "assets/media/how-to-use/es/import/teams-widget-63fdbb28.webp", width: 940, height: 316 },
    dark: { src: "assets/media/how-to-use/es/import/teams-widget-dark-91d26347.webp", width: 940, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/es/import/teams-widget-mobile-1e08ca26.webp", width: 824, height: 684 },
    darkMobile: { src: "assets/media/how-to-use/es/import/teams-widget-mobile-dark-6dc1b5a3.webp", width: 824, height: 684 }
  },
  opponentsHeader: {
    light: { src: "assets/media/how-to-use/es/import/opponents-header-4c06a2c4.webp", width: 940, height: 103 },
    dark: { src: "assets/media/how-to-use/es/import/opponents-header-dark-f5aa83bc.webp", width: 940, height: 103 },
    lightMobile: { src: "assets/media/how-to-use/es/import/opponents-header-mobile-4ae75ccc.webp", width: 824, height: 972 },
    darkMobile: { src: "assets/media/how-to-use/es/import/opponents-header-mobile-dark-73443395.webp", width: 824, height: 972 }
  }
} satisfies Record<string, HowToUseImage>
