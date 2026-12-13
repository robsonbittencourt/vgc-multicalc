import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const IMPORT_IMAGES = {
  importModal: {
    light: { src: "assets/media/how-to-use/zh-Hans/import/import-modal-39506359.webp", width: 458, height: 544 },
    dark: { src: "assets/media/how-to-use/zh-Hans/import/import-modal-dark-7a7924e4.webp", width: 458, height: 544 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/import/import-modal-mobile-effd099a.webp", width: 760, height: 1084 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/import/import-modal-mobile-dark-7edec130.webp", width: 760, height: 1084 }
  },
  buildActions: {
    light: { src: "assets/media/how-to-use/zh-Hans/import/build-actions-b7d8bbbd.webp", width: 940, height: 52 },
    dark: { src: "assets/media/how-to-use/zh-Hans/import/build-actions-dark-6f6005e5.webp", width: 940, height: 52 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/import/build-actions-mobile-60f4fbf6.webp", width: 824, height: 106 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/import/build-actions-mobile-dark-2ecbe6f0.webp", width: 824, height: 106 }
  },
  teamsWidget: {
    light: { src: "assets/media/how-to-use/zh-Hans/import/teams-widget-0b52b08e.webp", width: 940, height: 321 },
    dark: { src: "assets/media/how-to-use/zh-Hans/import/teams-widget-dark-ab13721d.webp", width: 940, height: 321 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/import/teams-widget-mobile-ad789cff.webp", width: 824, height: 684 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/import/teams-widget-mobile-dark-31cbab01.webp", width: 824, height: 684 }
  },
  opponentsHeader: {
    light: { src: "assets/media/how-to-use/zh-Hans/import/opponents-header-f3fb92aa.webp", width: 940, height: 105 },
    dark: { src: "assets/media/how-to-use/zh-Hans/import/opponents-header-dark-49e28929.webp", width: 940, height: 105 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/import/opponents-header-mobile-a42e1b72.webp", width: 824, height: 996 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/import/opponents-header-mobile-dark-3a2edd27.webp", width: 824, height: 996 }
  }
} satisfies Record<string, HowToUseImage>
