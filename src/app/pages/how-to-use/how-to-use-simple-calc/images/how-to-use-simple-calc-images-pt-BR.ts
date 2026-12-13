import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export const SIMPLE_CALC_IMAGES = {
  oneVsOne: {
    light: { src: "assets/media/how-to-use/pt-BR/one-vs-one/one-vs-one-3293596a.webp", width: 1600, height: 900 },
    dark: { src: "assets/media/how-to-use/pt-BR/one-vs-one/one-vs-one-dark-f6ac4de9.webp", width: 1600, height: 900 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/one-vs-one/one-vs-one-mobile-569c4037.webp", width: 824, height: 1830 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/one-vs-one/one-vs-one-mobile-dark-c90e5f7d.webp", width: 824, height: 1830 }
  },
  customization: {
    light: { src: "assets/media/how-to-use/pt-BR/one-vs-one/customization-726d02a4.webp", width: 940, height: 761 },
    dark: { src: "assets/media/how-to-use/pt-BR/one-vs-one/customization-dark-3aaf9b84.webp", width: 940, height: 761 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/one-vs-one/customization-mobile-91036406.webp", width: 824, height: 1782 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/one-vs-one/customization-mobile-dark-c7f315f0.webp", width: 824, height: 1782 }
  },
  field: {
    light: { src: "assets/media/how-to-use/pt-BR/one-vs-one/field-d6435343.webp", width: 1600, height: 293 },
    dark: { src: "assets/media/how-to-use/pt-BR/one-vs-one/field-dark-fc57094f.webp", width: 1600, height: 293 },
    lightMobile: { src: "assets/media/how-to-use/pt-BR/one-vs-one/field-mobile-6156018e.webp", width: 768, height: 1864 },
    darkMobile: { src: "assets/media/how-to-use/pt-BR/one-vs-one/field-mobile-dark-6de7b707.webp", width: 768, height: 1864 }
  }
} satisfies Record<string, HowToUseImage>
