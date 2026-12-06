const HIRAGANA = /[ぁ-ゖ]/g

const KATAKANA_OFFSET = 0x60

const LATIN_ACCENTS = /[\u0300-\u036f]/g

export function searchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(LATIN_ACCENTS, "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(HIRAGANA, kana => String.fromCharCode(kana.charCodeAt(0) + KATAKANA_OFFSET))
}
