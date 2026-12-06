import { TypeName } from "@data/types"
import { Translate } from "@app/i18n/ui-text"

export type PasteMove = {
  name: string
  type?: string
}

export type PasteSpreadPoints = {
  points: number
  stat: string
}

export type PasteForm = {
  name: string
  ability?: string
  type1: TypeName
  type2?: TypeName
}

export type PasteCard = PasteForm & {
  mega?: PasteForm
  item: string
  itemSprite?: string
  nature?: string
  natureBoost?: string
  natureDrop?: string
  teraType?: string
  moves: PasteMove[]
  spread: PasteSpreadPoints[]
}

export function spreadText(spread: PasteSpreadPoints[], translate: Translate): string {
  return spread.map(({ points, stat }) => `${points}\u00a0${translate(stat)}`).join("\u00a0/ ")
}
