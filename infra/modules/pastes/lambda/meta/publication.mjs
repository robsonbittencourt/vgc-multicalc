import { nextRefresh } from "../stats-core.mjs"

const META_HOUR_UTC = 9
const TUESDAY = 2
const SATURDAY = 6
const DAILY_DAYS = 14
const DAY_MS = 86400000

export function isPublicationDay(day, start) {
  const date = new Date(day)
  const daysSinceStart = (date - new Date(start)) / DAY_MS

  return daysSinceStart < DAILY_DAYS || [TUESDAY, SATURDAY].includes(date.getUTCDay())
}

export function publicationDue({ day, start, lastPublished }) {
  if (!lastPublished) return true

  let expected = day

  while (!isPublicationDay(expected, start)) expected = addDays(expected, -1)

  return expected === day || lastPublished < expected
}

export function nextPublication(now, start) {
  const next = nextRefresh(now, META_HOUR_UTC)

  while (!isPublicationDay(isoDay(next), start)) next.setUTCDate(next.getUTCDate() + 1)

  return next
}

function addDays(day, days) {
  return isoDay(new Date(Date.parse(day) + days * DAY_MS))
}

function isoDay(date) {
  return date.toISOString().slice(0, 10)
}
