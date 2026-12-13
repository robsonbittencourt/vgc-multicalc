import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SP_OPTIMIZER_IMAGES = {
  survive: {
    light: { src: "assets/media/how-to-use/ko/sp-optimizer/survive-d43f0fa8.webp", width: 940, height: 863 },
    dark: { src: "assets/media/how-to-use/ko/sp-optimizer/survive-dark-cd153d6f.webp", width: 940, height: 863 },
    lightMobile: { src: "assets/media/how-to-use/ko/sp-optimizer/survive-mobile-7a40770a.webp", width: 782, height: 316 },
    darkMobile: { src: "assets/media/how-to-use/ko/sp-optimizer/survive-mobile-dark-38185b24.webp", width: 782, height: 316 }
  },
  ko: {
    light: { src: "assets/media/how-to-use/ko/sp-optimizer/ko-16b1b916.webp", width: 913, height: 102 },
    dark: { src: "assets/media/how-to-use/ko/sp-optimizer/ko-dark-b13a7155.webp", width: 913, height: 102 },
    lightMobile: { src: "assets/media/how-to-use/ko/sp-optimizer/ko-mobile-1aa95878.webp", width: 782, height: 304 },
    darkMobile: { src: "assets/media/how-to-use/ko/sp-optimizer/ko-mobile-dark-49dee7ce.webp", width: 782, height: 304 }
  }
} satisfies Record<string, HowToUseImage>
