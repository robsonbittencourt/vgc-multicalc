import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/fr/one-vs-one/one-vs-one-f10e9241.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/fr/one-vs-one/one-vs-one-dark-f3ea8b25.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/fr/one-vs-one/one-vs-one-mobile-7a8e2da3.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/fr/one-vs-one/one-vs-one-mobile-dark-c9566aaf.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/fr/one-vs-one/customization-8ec7732d.webp", width: 940, height: 761 },
    dark: { src: "assets/media/how-to-use/fr/one-vs-one/customization-dark-c3338d99.webp", width: 940, height: 761 },
    lightMobile: { src: "assets/media/how-to-use/fr/one-vs-one/customization-mobile-6c9d7489.webp", width: 824, height: 1844 },
    darkMobile: { src: "assets/media/how-to-use/fr/one-vs-one/customization-mobile-dark-3a43df03.webp", width: 824, height: 1844 }
  },
  field: {
    light: { src: "assets/media/how-to-use/fr/one-vs-one/field-95b95f39.webp", width: 1600, height: 293 },
    dark: { src: "assets/media/how-to-use/fr/one-vs-one/field-dark-ec9ba345.webp", width: 1600, height: 293 },
    lightMobile: { src: "assets/media/how-to-use/fr/one-vs-one/field-mobile-d48dae8a.webp", width: 768, height: 1934 },
    darkMobile: { src: "assets/media/how-to-use/fr/one-vs-one/field-mobile-dark-53300ee2.webp", width: 768, height: 1934 }
  }
} satisfies Record<string, HowToUseImage>
