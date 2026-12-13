import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SP_OPTIMIZER_IMAGES = {
  survive: {
    light: { src: "assets/media/how-to-use/es-419/sp-optimizer/survive-f4230e50.webp", width: 940, height: 843 },
    dark: { src: "assets/media/how-to-use/es-419/sp-optimizer/survive-dark-8cc71707.webp", width: 940, height: 843 },
    lightMobile: { src: "assets/media/how-to-use/es/sp-optimizer/survive-mobile-23ea5e08.webp", width: 782, height: 374 },
    darkMobile: { src: "assets/media/how-to-use/es/sp-optimizer/survive-mobile-dark-e77ef0ef.webp", width: 782, height: 374 }
  },
  ko: {
    light: { src: "assets/media/how-to-use/es/sp-optimizer/ko-3b40dc77.webp", width: 913, height: 97 },
    dark: { src: "assets/media/how-to-use/es/sp-optimizer/ko-dark-7f912776.webp", width: 913, height: 97 },
    lightMobile: { src: "assets/media/how-to-use/es/sp-optimizer/ko-mobile-d9d87433.webp", width: 782, height: 296 },
    darkMobile: { src: "assets/media/how-to-use/es/sp-optimizer/ko-mobile-dark-10ffa37b.webp", width: 782, height: 296 }
  }
} satisfies Record<string, HowToUseImage>
