import { Language } from "@data/i18n/localized-names"

export type OgScreen = "home" | "team-vs-many" | "many-vs-team" | "speed-calc" | "probability-calc" | "type-calc" | "teams"

export const OG_IMAGE_VERSION = "v1"

export function ogImagePath(screen: OgScreen, language: Language): string {
  return `assets/media/og/${OG_IMAGE_VERSION}/${language}/${screen}.png`
}
