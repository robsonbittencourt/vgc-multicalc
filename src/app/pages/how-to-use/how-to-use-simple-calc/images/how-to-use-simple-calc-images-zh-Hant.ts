import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/one-vs-one-49759441.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/one-vs-one-dark-679258d6.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/one-vs-one-mobile-89ebf0e0.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/one-vs-one-mobile-dark-78962e26.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/customization-8c1336ff.webp", width: 940, height: 771 },
    dark: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/customization-dark-c602162d.webp", width: 940, height: 771 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/customization-mobile-95b72c3f.webp", width: 824, height: 1732 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/customization-mobile-dark-b8a9e700.webp", width: 824, height: 1732 }
  },
  field: {
    light: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/field-d59f3f8d.webp", width: 1600, height: 302 },
    dark: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/field-dark-d5023f42.webp", width: 1600, height: 302 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/field-mobile-88a97315.webp", width: 768, height: 1898 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hant/one-vs-one/field-mobile-dark-466ff79b.webp", width: 768, height: 1898 }
  }
} satisfies Record<string, HowToUseImage>
