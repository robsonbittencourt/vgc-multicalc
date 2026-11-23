import { Language } from "@data/i18n/localized-names"
import { RawDesc } from "@data/types"
import { KoPhrases } from "@calc/engine/ko-phrases"
import { DESCRIPTION_EN } from "@calc/engine/description-text"
import { DESCRIPTION_ES, DESCRIPTION_ES_419 } from "@calc/engine/description-text-es"
import { DESCRIPTION_JA } from "@calc/engine/description-text-ja"
import { DESCRIPTION_PT_BR } from "@calc/engine/description-text-pt"
import { DESCRIPTION_ZH_HANS, DESCRIPTION_ZH_HANT } from "@calc/engine/description-text-zh"
import { DESCRIPTION_KO } from "@calc/engine/description-text-ko"
import { DESCRIPTION_IT } from "@calc/engine/description-text-it"
import { DESCRIPTION_DE } from "@calc/engine/description-text-de"
import { DESCRIPTION_FR } from "@calc/engine/description-text-fr"

export type DescriptionLanguage = {
  ko: KoPhrases
  description: (rawDesc: RawDesc, omitDefenderItem?: boolean) => string
  attacker: (rawDesc: RawDesc) => string
  defenderTail: (rawDesc: RawDesc, omitDefenderItem?: boolean) => string
  name: (name: string) => string
  stats: (text: string) => string
  residual: (text: string) => string
  reducedBy: (item: string) => string
  staminaConsidered: () => string
  statChangesConsidered: string
  overTurns: (turns: number) => string
  and: string
  worstMoveEver: string
}

let languages: Record<Language, DescriptionLanguage> | undefined

export function descriptionLanguage(language: Language): DescriptionLanguage {
  languages ??= {
    en: DESCRIPTION_EN,
    es: DESCRIPTION_ES,
    "es-419": DESCRIPTION_ES_419,
    ja: DESCRIPTION_JA,
    fr: DESCRIPTION_FR,
    de: DESCRIPTION_DE,
    it: DESCRIPTION_IT,
    ko: DESCRIPTION_KO,
    "zh-Hans": DESCRIPTION_ZH_HANS,
    "zh-Hant": DESCRIPTION_ZH_HANT,
    "pt-BR": DESCRIPTION_PT_BR
  }

  return languages[language]
}

export function koAfterSeparator(language: Language): string {
  return descriptionLanguage(language).ko.afterSeparator
}

export function attackersJoiner(language: Language): string {
  return ` ${descriptionLanguage(language).and} `
}
