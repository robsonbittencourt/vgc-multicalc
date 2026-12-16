import { RawDesc } from "@data/types"

const METRONOME_BOOSTS = ["1x", "1.2x", "1.4x", "1.6x", "1.8x", "2x"]

export const MAX_CONSECUTIVE_USES = METRONOME_BOOSTS.length - 1

export function metronomeUsesOverTurns(description: RawDesc, turns: number): RawDesc {
  if (!description.metronomeUses || turns === 1) return description

  return { ...description, attackerItem: "Metronome", metronomeUses: { first: description.metronomeUses.first, last: description.metronomeUses.last + turns - 1 } }
}

export function withMetronomeBoost(item: string, description: RawDesc): string {
  const uses = description.metronomeUses

  if (!uses) return item

  const first = boostText(uses.first)
  const last = boostText(uses.last)

  return `${item} (${first === last ? first : `${first}-${last}`})`
}

function boostText(consecutiveUses: number): string {
  return METRONOME_BOOSTS[Math.min(consecutiveUses, MAX_CONSECUTIVE_USES)]
}
