const HIRAGANA = /[ぁ-ゖ]/g

const KATAKANA_OFFSET = 0x60

const APOSTROPHES = /[’‘`´]/g

const MIDDLE_DOTS = /·/g

const LATIN_ACCENTS = /[\u0300-\u036f]/g

export function searchText(value: string): string {
  return value
    .replace(APOSTROPHES, "'")
    .replace(MIDDLE_DOTS, "・")
    .normalize("NFKD")
    .replace(LATIN_ACCENTS, "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/ß/g, "ss")
    .replace(HIRAGANA, kana => String.fromCharCode(kana.charCodeAt(0) + KATAKANA_OFFSET))
}
