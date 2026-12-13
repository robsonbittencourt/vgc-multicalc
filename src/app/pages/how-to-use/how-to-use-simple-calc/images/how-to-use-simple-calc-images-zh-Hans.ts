import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/one-vs-one-bdc1cd16.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/one-vs-one-dark-b240f5f7.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/one-vs-one-mobile-5d89d8f5.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/one-vs-one-mobile-dark-6f006135.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/customization-d15c6ccf.webp", width: 940, height: 771 },
    dark: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/customization-dark-7e7cdc0d.webp", width: 940, height: 771 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/customization-mobile-4b2be229.webp", width: 824, height: 1732 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/customization-mobile-dark-043681f0.webp", width: 824, height: 1732 }
  },
  field: {
    light: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/field-9fd1431a.webp", width: 1600, height: 302 },
    dark: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/field-dark-698482ad.webp", width: 1600, height: 302 },
    lightMobile: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/field-mobile-a396b9df.webp", width: 768, height: 1898 },
    darkMobile: { src: "assets/media/how-to-use/zh-Hans/one-vs-one/field-mobile-dark-12a2e37e.webp", width: 768, height: 1898 }
  }
} satisfies Record<string, HowToUseImage>
