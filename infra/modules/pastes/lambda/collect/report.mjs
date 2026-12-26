import { daysBetween } from "./text.mjs"

const REPORT_KEY = "collect/report.json"
const REMINDER_WEEKDAY = 2
const FAILING_DAYS = 2

export function createReport(day) {
  const sources = {}

  function source(id, label) {
    sources[id] ??= { label, added: 0, updated: 0, hidden: 0, postponed: 0, notes: [], problems: [] }

    const current = sources[id]

    current.note ??= message => current.notes.push(message)
    current.problem ??= message => current.problems.push(message)

    return current
  }

  return {
    source,
    summary: known => ({ day, sources: Object.values(sources).map(({ note: _note, problem: _problem, problems, ...counts }) => ({ ...counts, problems: newProblems(counts.label, problems, known, day) })) })
  }
}

function newProblems(label, problems, known, day) {
  const prefix = `${label}: `

  Object.keys(known)
    .filter(key => key.startsWith(prefix) && !problems.includes(key.slice(prefix.length)))
    .forEach(key => delete known[key])

  return problems.filter(problem => {
    const since = (known[`${prefix}${problem}`] ??= day)
    const age = daysBetween(since, day)

    return age === 0 || age === FAILING_DAYS || new Date(day).getUTCDay() === REMINDER_WEEKDAY
  })
}

export async function saveReport(store, report) {
  await store.putJson(REPORT_KEY, report)
}

export async function readReport(store, day) {
  const report = await store.getJson(REPORT_KEY)

  return report?.day === day ? report : null
}
