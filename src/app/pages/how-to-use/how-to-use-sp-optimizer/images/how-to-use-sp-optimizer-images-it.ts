import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SP_OPTIMIZER_IMAGES = {
  survive: {
    light: { src: "assets/media/how-to-use/it/sp-optimizer/survive-ec480b2d.webp", width: 940, height: 843 },
    dark: { src: "assets/media/how-to-use/it/sp-optimizer/survive-dark-a8366a77.webp", width: 940, height: 843 },
    lightMobile: { src: "assets/media/how-to-use/it/sp-optimizer/survive-mobile-9ad6bbbf.webp", width: 782, height: 296 },
    darkMobile: { src: "assets/media/how-to-use/it/sp-optimizer/survive-mobile-dark-5ebd7ca1.webp", width: 782, height: 296 }
  },
  ko: {
    light: { src: "assets/media/how-to-use/it/sp-optimizer/ko-c881d47c.webp", width: 913, height: 97 },
    dark: { src: "assets/media/how-to-use/it/sp-optimizer/ko-dark-bdb3d713.webp", width: 913, height: 97 },
    lightMobile: { src: "assets/media/how-to-use/it/sp-optimizer/ko-mobile-a50f902c.webp", width: 782, height: 296 },
    darkMobile: { src: "assets/media/how-to-use/it/sp-optimizer/ko-mobile-dark-7b6c546a.webp", width: 782, height: 296 }
  }
} satisfies Record<string, HowToUseImage>
