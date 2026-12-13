import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/en/one-vs-one/one-vs-one-08e28bba.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/en/one-vs-one/one-vs-one-dark-bc775af6.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/en/one-vs-one/one-vs-one-mobile-9b049d8a.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/en/one-vs-one/one-vs-one-mobile-dark-5158428e.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/en/one-vs-one/customization-cee7c9de.webp", width: 940, height: 761 },
    dark: { src: "assets/media/how-to-use/en/one-vs-one/customization-dark-ca42a795.webp", width: 940, height: 761 },
    lightMobile: { src: "assets/media/how-to-use/en/one-vs-one/customization-mobile-94738e8c.webp", width: 824, height: 1700 },
    darkMobile: { src: "assets/media/how-to-use/en/one-vs-one/customization-mobile-dark-6fea3224.webp", width: 824, height: 1700 }
  },
  field: {
    light: { src: "assets/media/how-to-use/en/one-vs-one/field-26818c0d.webp", width: 1600, height: 293 },
    dark: { src: "assets/media/how-to-use/en/one-vs-one/field-dark-6500dbfb.webp", width: 1600, height: 293 },
    lightMobile: { src: "assets/media/how-to-use/en/one-vs-one/field-mobile-2a95ee98.webp", width: 768, height: 1864 },
    darkMobile: { src: "assets/media/how-to-use/en/one-vs-one/field-mobile-dark-ea71863f.webp", width: 768, height: 1864 }
  }
} satisfies Record<string, HowToUseImage>
