import { evToSp, MAX_SPS_PER_STAT, spToEv } from "@multicalc/utils"
import { parseShowdownText } from "@store/user-data/showdown-text-parser"

export type HiddenPoints = Record<string, string>

const POINTS_LINE = /^\s*EVs:.*\d+\s+(?:hp|atk|def|spa|spd|spe)\b/i
const POINTS_VALUE = /\d+(?=\s+(?:hp|atk|def|spa|spd|spe)\b)/gi
const NATURE_OR_MOVE = /^\s*(?:[-~]|.*\sNature\s*$)/

export function hidePoints(text: string, hidden: HiddenPoints = {}): { text: string; hidden: HiddenPoints } {
  const nextHidden = text.trim() ? { ...hidden } : {}
  const blocks = splitBlocks(text).map(block => {
    const pointsLine = block.lines.find(line => POINTS_LINE.test(line))

    if (!block.key || !pointsLine) return block.lines

    nextHidden[block.key] = pointsLine

    return block.lines.filter(line => !POINTS_LINE.test(line))
  })

  return { text: blocks.flat().join("\n"), hidden: nextHidden }
}

export function restorePoints(text: string, hidden: HiddenPoints): string {
  const blocks = splitBlocks(text).map(({ key, lines }) => {
    const pointsLine = hidden[key]

    if (!pointsLine || lines.some(line => POINTS_LINE.test(line))) return lines

    const index = lines.findIndex((line, position) => position > 0 && NATURE_OR_MOVE.test(line))

    return index < 0 ? [...lines, pointsLine] : [...lines.slice(0, index), pointsLine, ...lines.slice(index)]
  })

  return blocks.flat().join("\n")
}

export function convertPoints(text: string, toSps: boolean): string {
  const lines = text.split("\n")
  const values = lines.filter(line => POINTS_LINE.test(line)).flatMap(line => line.match(POINTS_VALUE)!.map(Number))

  if (alreadyInUnit(values, toSps)) return text

  const convert = toSps ? evToSp : spToEv

  return lines.map(line => (POINTS_LINE.test(line) ? line.replace(POINTS_VALUE, value => `${convert(Number(value))}`) : line)).join("\n")
}

function alreadyInUnit(values: number[], toSps: boolean): boolean {
  const aboveSpLimit = values.some(value => value > MAX_SPS_PER_STAT)

  if (!toSps) return aboveSpLimit

  return !aboveSpLimit && values.some(value => value % 4 !== 0)
}

function splitBlocks(text: string): { key: string; lines: string[] }[] {
  const blocks: { key: string; lines: string[] }[] = []
  const occurrences: Record<string, number> = {}
  let insideSet = false

  for (const line of text.split("\n")) {
    const species = parseShowdownText(line).pokemon[0]?.species

    if (species === undefined) {
      insideSet = false
      blocks.push({ key: "", lines: [line] })
    } else if (insideSet) {
      blocks[blocks.length - 1].lines.push(line)
    } else {
      const name = species.toLowerCase()

      occurrences[name] = (occurrences[name] ?? 0) + 1
      insideSet = true
      blocks.push({ key: `${name}#${occurrences[name]}`, lines: [line] })
    }
  }

  return blocks
}
