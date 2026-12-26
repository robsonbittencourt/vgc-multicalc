import { daysBetween } from "./text.mjs"

const DAYS_AFTER_CHANGE = 30

export const TEAM_REGULATIONS = [
  { id: "M-C", start: "2026-09-02", sheet: "2001945654" },
  { id: "M-D", start: "2026-12-02", sheet: "1931060032" }
]

export function activeRegulations(today, regulations = TEAM_REGULATIONS) {
  return regulations.filter(({ start }, index) => {
    const next = regulations[index + 1]

    return start <= today && (!next || next.start > today || daysBetween(next.start, today) <= DAYS_AFTER_CHANGE)
  })
}
