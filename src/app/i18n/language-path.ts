import { Language } from "@data/i18n/localized-names"

export const URL_LANGUAGES: Exclude<Language, "en">[] = ["es", "es-419", "ja", "fr", "de", "it", "ko", "zh-Hans", "zh-Hant", "pt-BR"]

const PATHS_WITHOUT_LANGUAGE = /^\/(data|paste)\/[^/?#]/

export type LanguagePath = {
  language: Language
  path: string
}

export function languagePrefix(language: Language): string {
  return language === "en" ? "" : `/${language.toLowerCase()}`
}

export function splitLanguagePath(url: string): LanguagePath {
  const [, segment, rest] = url.match(/^\/?([^/?#]*)(.*)$/s)!
  const language = URL_LANGUAGES.find(value => value.toLowerCase() === segment)

  if (!language) return { language: "en", path: url }

  return { language, path: rest.startsWith("/") ? rest : `/${rest}` }
}

export function languagePath(path: string, language: Language): string {
  if (language === "en") return path

  const absolutePath = path.startsWith("/") ? path : `/${path}`

  return languagePrefix(language) + absolutePath.replace(/^\/(?=$|[?#])/, "")
}

export function hasLanguagePath(path: string): boolean {
  return !PATHS_WITHOUT_LANGUAGE.test(path)
}
