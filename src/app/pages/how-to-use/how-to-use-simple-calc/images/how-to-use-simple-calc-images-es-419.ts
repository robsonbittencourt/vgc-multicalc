import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/es-419/one-vs-one/one-vs-one-eae2bd20.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/es-419/one-vs-one/one-vs-one-dark-1e9ba705.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/es-419/one-vs-one/one-vs-one-mobile-c3383f92.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/es-419/one-vs-one/one-vs-one-mobile-dark-d4951722.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/es-419/one-vs-one/customization-78b9229a.webp", width: 940, height: 761 },
    dark: { src: "assets/media/how-to-use/es-419/one-vs-one/customization-dark-f9990f43.webp", width: 940, height: 761 },
    lightMobile: { src: "assets/media/how-to-use/es-419/one-vs-one/customization-mobile-62ba97bf.webp", width: 824, height: 1870 },
    darkMobile: { src: "assets/media/how-to-use/es-419/one-vs-one/customization-mobile-dark-80fa5ece.webp", width: 824, height: 1870 }
  },
  field: {
    light: { src: "assets/media/how-to-use/es-419/one-vs-one/field-bd4bd467.webp", width: 1600, height: 293 },
    dark: { src: "assets/media/how-to-use/es-419/one-vs-one/field-dark-dfed73f0.webp", width: 1600, height: 293 },
    lightMobile: { src: "assets/media/how-to-use/es-419/one-vs-one/field-mobile-b1f9e164.webp", width: 768, height: 1934 },
    darkMobile: { src: "assets/media/how-to-use/es-419/one-vs-one/field-mobile-dark-6d0e204f.webp", width: 768, height: 1934 }
  }
} satisfies Record<string, HowToUseImage>
