import { nameKey } from "./text.mjs"

const DIVISION = /\s*\((seniors?|juniors?)\)\s*$/i
const RULES = [
  [/^(\d{4}) (.+) Premier Ball League$/, "$2 PBL $1"],
  [/^(\d{4}) (.+?) Championships?$/, "$2 $1"],
  [/^(.+) Special (\d{4})$/, "$1 SPE $2"],
  [/^(VR \w+ Challenge) #1$/, "$1"],
  [/^Latin America International (\d{4})$/, "LAIC $1"],
  [/^Europe International (\d{4})$/, "EUIC $1"],
  [/^North America International (\d{4})$/, "NAIC $1"],
  [/^Oceania International (\d{4})$/, "OCIC $1"]
]

export function eventName(title, corrections = {}) {
  return corrections[title] ?? RULES.reduce((name, [pattern, replacement]) => name.replace(pattern, replacement), title)
}

export function eventKey(event) {
  return nameKey(eventName((event ?? "").replace(DIVISION, "").trim()))
    .split(" ")
    .sort()
    .join(" ")
}

export function divisionOf(...texts) {
  return (
    texts
      .join(" ")
      .match(/\b(senior|junior)s?\b/i)?.[1]
      .toLowerCase() ?? "masters"
  )
}
