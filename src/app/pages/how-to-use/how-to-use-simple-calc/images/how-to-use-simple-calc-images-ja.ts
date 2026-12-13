import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/ja/one-vs-one/one-vs-one-93f0f8be.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/ja/one-vs-one/one-vs-one-dark-928fae11.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/ja/one-vs-one/one-vs-one-mobile-3d98f2b0.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/ja/one-vs-one/one-vs-one-mobile-dark-e5d79d97.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/ja/one-vs-one/customization-fdc1eaf4.webp", width: 940, height: 771 },
    dark: { src: "assets/media/how-to-use/ja/one-vs-one/customization-dark-fddca89e.webp", width: 940, height: 771 },
    lightMobile: { src: "assets/media/how-to-use/ja/one-vs-one/customization-mobile-14f2537a.webp", width: 824, height: 1882 },
    darkMobile: { src: "assets/media/how-to-use/ja/one-vs-one/customization-mobile-dark-cdbb3264.webp", width: 824, height: 1882 }
  },
  field: {
    light: { src: "assets/media/how-to-use/ja/one-vs-one/field-85830f26.webp", width: 1600, height: 302 },
    dark: { src: "assets/media/how-to-use/ja/one-vs-one/field-dark-c14494a4.webp", width: 1600, height: 302 },
    lightMobile: { src: "assets/media/how-to-use/ja/one-vs-one/field-mobile-4a3163cf.webp", width: 768, height: 1968 },
    darkMobile: { src: "assets/media/how-to-use/ja/one-vs-one/field-mobile-dark-1f0f6771.webp", width: 768, height: 1968 }
  }
} satisfies Record<string, HowToUseImage>
