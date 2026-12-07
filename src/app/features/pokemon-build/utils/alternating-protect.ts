import { Field } from "@multicalc/model"

export type AlternatingProtectSides = { defending: boolean; target: boolean }

export function alternatingProtectSides(field: Field, oneVsOne: boolean, isRightSide: boolean): AlternatingProtectSides {
  if (!oneVsOne) {
    return { defending: field.defenderSide.isAlternatingProtect, target: field.defenderSide.isAlternatingProtect }
  }

  const ownSide = isRightSide ? field.defenderSide : field.attackerSide
  const targetSide = isRightSide ? field.attackerSide : field.defenderSide

  return { defending: ownSide.isAlternatingProtect, target: targetSide.isAlternatingProtect }
}
