import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const IMPORT_IMAGES = {
  importModal: {
    light: { src: "assets/media/how-to-use/es/import/import-modal-fa74083d.webp", width: 458, height: 544 },
    dark: { src: "assets/media/how-to-use/es/import/import-modal-dark-086192c9.webp", width: 458, height: 544 },
    lightMobile: { src: "assets/media/how-to-use/es/import/import-modal-mobile-2ece4943.webp", width: 760, height: 1084 },
    darkMobile: { src: "assets/media/how-to-use/es/import/import-modal-mobile-dark-8b833686.webp", width: 760, height: 1084 }
  },
  buildActions: {
    light: { src: "assets/media/how-to-use/pt-BR/import/build-actions-18be3030.webp", width: 940, height: 52 },
    dark: { src: "assets/media/how-to-use/pt-BR/import/build-actions-dark-3bb6a74a.webp", width: 940, height: 52 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/import/build-actions-mobile-bd973a85.webp", width: 824, height: 106 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/import/build-actions-mobile-dark-587efb9a.webp", width: 824, height: 106 }
  },
  teamsWidget: {
    light: { src: "assets/media/how-to-use/pt-BR/import/teams-widget-c2f5bed5.webp", width: 940, height: 316 },
    dark: { src: "assets/media/how-to-use/pt-BR/import/teams-widget-dark-34d420fd.webp", width: 940, height: 316 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/import/teams-widget-mobile-2571942b.webp", width: 824, height: 684 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/import/teams-widget-mobile-dark-53a77876.webp", width: 824, height: 684 }
  },
  opponentsHeader: {
    light: { src: "assets/media/how-to-use/pt-BR/import/opponents-header-7181e951.webp", width: 940, height: 103 },
    dark: { src: "assets/media/how-to-use/pt-BR/import/opponents-header-dark-389d36fe.webp", width: 940, height: 103 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/import/opponents-header-mobile-1f168c3c.webp", width: 824, height: 972 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/import/opponents-header-mobile-dark-10e58d13.webp", width: 824, height: 972 }
  }
} satisfies Record<string, HowToUseImage>
