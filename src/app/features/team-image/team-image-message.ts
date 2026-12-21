import { Translate } from "@app/i18n/ui-text"
import { PROBLEM_MESSAGES, TeamImageError } from "@ocr"
import { PostImagesError } from "@features/team-image/post-images"

const FIELD_TEXTS: Record<string, string> = { name: "Name", ability: "Ability", item: "Item", nature: "Nature", "points total": "SPs", HP: "HP", Attack: "Atk", Defense: "Def", "Sp. Atk": "SpA", "Sp. Def": "SpD", Speed: "Spe" }

export function teamImageErrorMessage(error: unknown, translate: Translate): string {
  if (error instanceof TeamImageError) return teamImageErrorText(error, translate)
  if (error instanceof PostImagesError) return translate("Could not open this post. Save its images and add them here.")

  return translate("This image could not be read.")
}

function teamImageErrorText({ reason, unread }: TeamImageError, translate: Translate): string {
  const lines = unread.map(({ position, pokemon, fields }) => `${pokemon ?? `Pokémon ${position}`}: ${fields.map(field => fieldText(field, translate)).join(", ")}`)

  return [translate(PROBLEM_MESSAGES[reason]), ...lines].join("\n")
}

function fieldText(field: string, translate: Translate): string {
  const slot = field.match(/^move (\d)$/)

  return slot ? translate("Move {number}", { number: slot[1] }) : translate(FIELD_TEXTS[field])
}
