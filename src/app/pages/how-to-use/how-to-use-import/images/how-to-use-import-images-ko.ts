import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const IMPORT_IMAGES = {
  importModal: {
    light: { src: "assets/media/how-to-use/ko/import/import-modal-e255257c.webp", width: 458, height: 544 },
    dark: { src: "assets/media/how-to-use/ko/import/import-modal-dark-1abaab78.webp", width: 458, height: 544 },
    lightMobile: { src: "assets/media/how-to-use/ko/import/import-modal-mobile-81545e4d.webp", width: 760, height: 1084 },
    darkMobile: { src: "assets/media/how-to-use/ko/import/import-modal-mobile-dark-9f62a001.webp", width: 760, height: 1084 }
  },
  buildActions: {
    light: { src: "assets/media/how-to-use/ko/import/build-actions-2d93c85e.webp", width: 940, height: 52 },
    dark: { src: "assets/media/how-to-use/ko/import/build-actions-dark-6d1cfef1.webp", width: 940, height: 52 },
    lightMobile: { src: "assets/media/how-to-use/ko/import/build-actions-mobile-fea02e62.webp", width: 824, height: 106 },
    darkMobile: { src: "assets/media/how-to-use/ko/import/build-actions-mobile-dark-c780fec1.webp", width: 824, height: 106 }
  },
  teamsWidget: {
    light: { src: "assets/media/how-to-use/ko/import/teams-widget-08d11fd5.webp", width: 940, height: 321 },
    dark: { src: "assets/media/how-to-use/ko/import/teams-widget-dark-34328240.webp", width: 940, height: 321 },
    lightMobile: { src: "assets/media/how-to-use/ko/import/teams-widget-mobile-c4ef9609.webp", width: 824, height: 684 },
    darkMobile: { src: "assets/media/how-to-use/ko/import/teams-widget-mobile-dark-0cc45ba3.webp", width: 824, height: 684 }
  },
  opponentsHeader: {
    light: { src: "assets/media/how-to-use/ko/import/opponents-header-fdddb6f5.webp", width: 940, height: 105 },
    dark: { src: "assets/media/how-to-use/ko/import/opponents-header-dark-58a2b5ca.webp", width: 940, height: 105 },
    lightMobile: { src: "assets/media/how-to-use/ko/import/opponents-header-mobile-e192c34d.webp", width: 824, height: 996 },
    darkMobile: { src: "assets/media/how-to-use/ko/import/opponents-header-mobile-dark-03f19917.webp", width: 824, height: 996 }
  }
} satisfies Record<string, HowToUseImage>
