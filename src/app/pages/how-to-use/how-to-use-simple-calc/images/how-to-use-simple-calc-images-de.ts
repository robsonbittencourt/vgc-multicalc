import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/de/one-vs-one/one-vs-one-073fa062.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/de/one-vs-one/one-vs-one-dark-b913f31d.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/de/one-vs-one/one-vs-one-mobile-c508da33.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/de/one-vs-one/one-vs-one-mobile-dark-1554c5bb.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/de/one-vs-one/customization-d2107bc6.webp", width: 940, height: 761 },
    dark: { src: "assets/media/how-to-use/de/one-vs-one/customization-dark-1f056913.webp", width: 940, height: 761 },
    lightMobile: { src: "assets/media/how-to-use/de/one-vs-one/customization-mobile-dbee7d4e.webp", width: 824, height: 1914 },
    darkMobile: { src: "assets/media/how-to-use/de/one-vs-one/customization-mobile-dark-a8b9dbb5.webp", width: 824, height: 1914 }
  },
  field: {
    light: { src: "assets/media/how-to-use/de/one-vs-one/field-defc9db2.webp", width: 1600, height: 293 },
    dark: { src: "assets/media/how-to-use/de/one-vs-one/field-dark-3c877ab2.webp", width: 1600, height: 293 },
    lightMobile: { src: "assets/media/how-to-use/de/one-vs-one/field-mobile-166368a9.webp", width: 768, height: 2074 },
    darkMobile: { src: "assets/media/how-to-use/de/one-vs-one/field-mobile-dark-b94f1768.webp", width: 768, height: 2074 }
  }
} satisfies Record<string, HowToUseImage>
