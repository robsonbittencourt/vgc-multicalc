import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SP_OPTIMIZER_IMAGES = {
  survive: {
    light: { src: "assets/media/how-to-use/en/sp-optimizer/survive-8fbfaba0.webp", width: 940, height: 843 },
    dark: { src: "assets/media/how-to-use/en/sp-optimizer/survive-dark-1feb7ae6.webp", width: 940, height: 843 },
    lightMobile: { src: "assets/media/how-to-use/en/sp-optimizer/survive-mobile-850377a6.webp", width: 782, height: 296 },
    darkMobile: { src: "assets/media/how-to-use/en/sp-optimizer/survive-mobile-dark-f179ce8e.webp", width: 782, height: 296 }
  },
  ko: {
    light: { src: "assets/media/how-to-use/en/sp-optimizer/ko-50a4ea94.webp", width: 913, height: 97 },
    dark: { src: "assets/media/how-to-use/en/sp-optimizer/ko-dark-e89ab2f4.webp", width: 913, height: 97 },
    lightMobile: { src: "assets/media/how-to-use/en/sp-optimizer/ko-mobile-5ecc8dff.webp", width: 782, height: 296 },
    darkMobile: { src: "assets/media/how-to-use/en/sp-optimizer/ko-mobile-dark-33fab18d.webp", width: 782, height: 296 }
  }
} satisfies Record<string, HowToUseImage>
