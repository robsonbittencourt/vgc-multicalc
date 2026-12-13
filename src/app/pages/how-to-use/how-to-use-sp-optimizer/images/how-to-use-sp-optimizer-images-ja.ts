import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SP_OPTIMIZER_IMAGES = {
  survive: {
    light: { src: "assets/media/how-to-use/ja/sp-optimizer/survive-b70ed237.webp", width: 940, height: 863 },
    dark: { src: "assets/media/how-to-use/ja/sp-optimizer/survive-dark-f3deda53.webp", width: 940, height: 863 },
    lightMobile: { src: "assets/media/how-to-use/ja/sp-optimizer/survive-mobile-c96913cc.webp", width: 782, height: 316 },
    darkMobile: { src: "assets/media/how-to-use/ja/sp-optimizer/survive-mobile-dark-f00aa3ec.webp", width: 782, height: 316 }
  },
  ko: {
    light: { src: "assets/media/how-to-use/ja/sp-optimizer/ko-e36d915d.webp", width: 913, height: 102 },
    dark: { src: "assets/media/how-to-use/ja/sp-optimizer/ko-dark-973f700e.webp", width: 913, height: 102 },
    lightMobile: { src: "assets/media/how-to-use/ja/sp-optimizer/ko-mobile-07cf5b62.webp", width: 782, height: 304 },
    darkMobile: { src: "assets/media/how-to-use/ja/sp-optimizer/ko-mobile-dark-727c6913.webp", width: 782, height: 304 }
  }
} satisfies Record<string, HowToUseImage>
