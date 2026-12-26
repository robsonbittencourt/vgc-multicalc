const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
const NAMED_ENTITIES = { quot: '"', amp: "&", nbsp: " ", lt: "<", gt: ">", apos: "'" }
const DAY_MS = 86400000

export function decodeEntities(value) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&(quot|amp|nbsp|lt|gt|apos);/g, (_, name) => NAMED_ENTITIES[name])
}

export function plainText(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim()
}

export function nameKey(value) {
  return (value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
}

export function isoDate(day, month, year) {
  const position = MONTHS.indexOf(`${month}`.slice(0, 3).toLowerCase())

  return position < 0 ? null : `${year}-${`${position + 1}`.padStart(2, "0")}-${`${day}`.padStart(2, "0")}`
}

export function daysBetween(first, second) {
  return Math.round((Date.parse(second) - Date.parse(first)) / DAY_MS)
}

export function parseCsv(text) {
  const rows = []
  let row = []
  let field = ""
  let quoted = false

  for (let position = 0; position < text.length; position++) {
    const char = text[position]

    if (quoted) {
      if (char !== '"') field += char
      else if (text[position + 1] === '"') {
        field += '"'
        position++
      } else quoted = false
    } else if (char === '"') quoted = true
    else if (char === ",") {
      row.push(field)
      field = ""
    } else if (char === "\n") {
      rows.push([...row, field.replace(/\r$/, "")])
      row = []
      field = ""
    } else field += char
  }

  return field || row.length ? [...rows, [...row, field]] : rows
}
