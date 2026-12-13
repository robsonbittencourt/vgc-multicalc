import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/ko/one-vs-one/one-vs-one-4d6170b8.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/ko/one-vs-one/one-vs-one-dark-be415271.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/ko/one-vs-one/one-vs-one-mobile-23b12a00.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/ko/one-vs-one/one-vs-one-mobile-dark-86bfe0bc.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/ko/one-vs-one/customization-8f3e1e1f.webp", width: 940, height: 771 },
    dark: { src: "assets/media/how-to-use/ko/one-vs-one/customization-dark-c4ab61de.webp", width: 940, height: 771 },
    lightMobile: { src: "assets/media/how-to-use/ko/one-vs-one/customization-mobile-3ac4d3c0.webp", width: 824, height: 1732 },
    darkMobile: { src: "assets/media/how-to-use/ko/one-vs-one/customization-mobile-dark-80704d13.webp", width: 824, height: 1732 }
  },
  field: {
    light: { src: "assets/media/how-to-use/ko/one-vs-one/field-3d4efba9.webp", width: 1600, height: 302 },
    dark: { src: "assets/media/how-to-use/ko/one-vs-one/field-dark-2282187e.webp", width: 1600, height: 302 },
    lightMobile: { src: "assets/media/how-to-use/ko/one-vs-one/field-mobile-e55b0d7f.webp", width: 768, height: 1898 },
    darkMobile: { src: "assets/media/how-to-use/ko/one-vs-one/field-mobile-dark-6978ca47.webp", width: 768, height: 1898 }
  }
} satisfies Record<string, HowToUseImage>
