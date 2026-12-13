import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/it/one-vs-one/one-vs-one-ab66bfae.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/it/one-vs-one/one-vs-one-dark-b8520cf1.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/it/one-vs-one/one-vs-one-mobile-65770384.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/it/one-vs-one/one-vs-one-mobile-dark-7ef7a8c4.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/it/one-vs-one/customization-9c9c2458.webp", width: 940, height: 761 },
    dark: { src: "assets/media/how-to-use/it/one-vs-one/customization-dark-e49a1267.webp", width: 940, height: 761 },
    lightMobile: { src: "assets/media/how-to-use/it/one-vs-one/customization-mobile-40d580d7.webp", width: 824, height: 1900 },
    darkMobile: { src: "assets/media/how-to-use/it/one-vs-one/customization-mobile-dark-db2ed9e5.webp", width: 824, height: 1900 }
  },
  field: {
    light: { src: "assets/media/how-to-use/it/one-vs-one/field-548305be.webp", width: 1600, height: 293 },
    dark: { src: "assets/media/how-to-use/it/one-vs-one/field-dark-9bf4c89e.webp", width: 1600, height: 293 },
    lightMobile: { src: "assets/media/how-to-use/it/one-vs-one/field-mobile-447b64b2.webp", width: 768, height: 2074 },
    darkMobile: { src: "assets/media/how-to-use/it/one-vs-one/field-mobile-dark-9206b86e.webp", width: 768, height: 2074 }
  }
} satisfies Record<string, HowToUseImage>
