import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const IMPORT_IMAGES = {
  importModal: {
    light: { src: "assets/media/how-to-use/ja/import/import-modal-e5fc79ae.webp", width: 458, height: 544 },
    dark: { src: "assets/media/how-to-use/ja/import/import-modal-dark-f27af5e2.webp", width: 458, height: 544 },
    lightMobile: { src: "assets/media/how-to-use/ja/import/import-modal-mobile-710cd310.webp", width: 760, height: 1084 },
    darkMobile: { src: "assets/media/how-to-use/ja/import/import-modal-mobile-dark-a4c9145c.webp", width: 760, height: 1084 }
  },
  buildActions: {
    light: { src: "assets/media/how-to-use/ja/import/build-actions-15817ead.webp", width: 940, height: 52 },
    dark: { src: "assets/media/how-to-use/ja/import/build-actions-dark-fa0d1394.webp", width: 940, height: 52 },
    lightMobile: { src: "assets/media/how-to-use/ja/import/build-actions-mobile-7ca83ee1.webp", width: 824, height: 168 },
    darkMobile: { src: "assets/media/how-to-use/ja/import/build-actions-mobile-dark-7cc9cc00.webp", width: 824, height: 168 }
  },
  teamsWidget: {
    light: { src: "assets/media/how-to-use/ja/import/teams-widget-f44ac381.webp", width: 940, height: 321 },
    dark: { src: "assets/media/how-to-use/ja/import/teams-widget-dark-a27a5706.webp", width: 940, height: 321 },
    lightMobile: { src: "assets/media/how-to-use/ja/import/teams-widget-mobile-a4f25f3b.webp", width: 824, height: 684 },
    darkMobile: { src: "assets/media/how-to-use/ja/import/teams-widget-mobile-dark-f5d5d125.webp", width: 824, height: 684 }
  },
  opponentsHeader: {
    light: { src: "assets/media/how-to-use/ja/import/opponents-header-ed744824.webp", width: 940, height: 105 },
    dark: { src: "assets/media/how-to-use/ja/import/opponents-header-dark-318f11ac.webp", width: 940, height: 105 },
    lightMobile: { src: "assets/media/how-to-use/ja/import/opponents-header-mobile-cd9b0d82.webp", width: 824, height: 996 },
    darkMobile: { src: "assets/media/how-to-use/ja/import/opponents-header-mobile-dark-a4aae7b5.webp", width: 824, height: 996 }
  }
} satisfies Record<string, HowToUseImage>
