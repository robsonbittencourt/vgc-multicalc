import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/es/one-vs-one/one-vs-one-ece18626.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/es/one-vs-one/one-vs-one-dark-fad0132d.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/es/one-vs-one/one-vs-one-mobile-e6d80e78.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/es/one-vs-one/one-vs-one-mobile-dark-d401ab3a.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/es/one-vs-one/customization-5a591efb.webp", width: 940, height: 761 },
    dark: { src: "assets/media/how-to-use/es/one-vs-one/customization-dark-a653c146.webp", width: 940, height: 761 },
    lightMobile: { src: "assets/media/how-to-use/es/one-vs-one/customization-mobile-b5afec33.webp", width: 824, height: 1870 },
    darkMobile: { src: "assets/media/how-to-use/es/one-vs-one/customization-mobile-dark-0a030882.webp", width: 824, height: 1870 }
  },
  field: {
    light: { src: "assets/media/how-to-use/es/one-vs-one/field-22f078ef.webp", width: 1600, height: 293 },
    dark: { src: "assets/media/how-to-use/es/one-vs-one/field-dark-b0274c1d.webp", width: 1600, height: 293 },
    lightMobile: { src: "assets/media/how-to-use/es/one-vs-one/field-mobile-5a5c76af.webp", width: 768, height: 1934 },
    darkMobile: { src: "assets/media/how-to-use/es/one-vs-one/field-mobile-dark-95ffab97.webp", width: 768, height: 1934 }
  }
} satisfies Record<string, HowToUseImage>
