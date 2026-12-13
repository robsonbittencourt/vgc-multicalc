import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const IMPORT_IMAGES = {
  importModal: {
    light: { src: "assets/media/how-to-use/fr/import/import-modal-32fb3319.webp", width: 458, height: 544 },
    dark: { src: "assets/media/how-to-use/fr/import/import-modal-dark-f1e847a9.webp", width: 458, height: 544 },
    lightMobile: { src: "assets/media/how-to-use/fr/import/import-modal-mobile-51ce5210.webp", width: 760, height: 1084 },
    darkMobile: { src: "assets/media/how-to-use/fr/import/import-modal-mobile-dark-23ead429.webp", width: 760, height: 1084 }
  },
  buildActions: {
    light: { src: "assets/media/how-to-use/fr/import/build-actions-c03ae9af.webp", width: 940, height: 52 },
    dark: { src: "assets/media/how-to-use/fr/import/build-actions-dark-2e12f2ef.webp", width: 940, height: 52 },
    lightMobile: { src: "assets/media/how-to-use/fr/import/build-actions-mobile-8d72ebad.webp", width: 824, height: 168 },
    darkMobile: { src: "assets/media/how-to-use/fr/import/build-actions-mobile-dark-9e09821a.webp", width: 824, height: 168 }
  },
  teamsWidget: {
    light: { src: "assets/media/how-to-use/fr/import/teams-widget-66850f62.webp", width: 940, height: 316 },
    dark: { src: "assets/media/how-to-use/fr/import/teams-widget-dark-17fa4d61.webp", width: 940, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/fr/import/teams-widget-mobile-f82d59d8.webp", width: 824, height: 684 },
    darkMobile: { src: "assets/media/how-to-use/fr/import/teams-widget-mobile-dark-b6d0244d.webp", width: 824, height: 684 }
  },
  opponentsHeader: {
    light: { src: "assets/media/how-to-use/fr/import/opponents-header-0ec03ea4.webp", width: 940, height: 103 },
    dark: { src: "assets/media/how-to-use/fr/import/opponents-header-dark-f39fdc06.webp", width: 940, height: 103 },
    lightMobile: { src: "assets/media/how-to-use/fr/import/opponents-header-mobile-8ffd5f73.webp", width: 824, height: 972 },
    darkMobile: { src: "assets/media/how-to-use/fr/import/opponents-header-mobile-dark-bed0a838.webp", width: 824, height: 972 }
  }
} satisfies Record<string, HowToUseImage>
