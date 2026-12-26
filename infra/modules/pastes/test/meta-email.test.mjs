import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { metaChanges } from "../lambda/meta/changes.mjs"
import { failureEmail, successEmail } from "../lambda/meta/email.mjs"
import { runAndNotify } from "../lambda/meta/notify.mjs"

const names = Array.from({ length: 60 }, (_, index) => `P${index + 1}`)
const set = overrides => ({ items: ["Life Orb", "Focus Sash"], moves: ["A", "B", "C", "D"], nature: "Timid", sps: { spe: 32 }, ...overrides })
const setsOf = (usage, changed = {}) => Object.fromEntries(usage.map(name => [name, changed[name] ?? set()]))
const statusOf = (usage, percentage, counted) => ({ generatedAt: "2026-12-25", counted, usage, percentages: Object.fromEntries(usage.map(name => [name, percentage])) })

function compare(usage, previousUsage, changedSets) {
  return metaChanges({
    meta: { usage, sets: setsOf(usage, changedSets) },
    status: statusOf(usage, 20.5, 1100),
    previousMeta: { usage: previousUsage, sets: setsOf(previousUsage) },
    previousStatus: statusOf(previousUsage, 19.3, 1000)
  })
}

const resultWith = changes => ({ regulation: "M-D", metaPublished: true, nextUpdate: "2026-12-29", tournaments: 212, newTournaments: [{ name: "Cup <1>", players: 64 }], counted: 1100, showdown: null, changes, warnings: [] })

describe("metaChanges", () => {
  it("should find who entered, left and moved", () => {
    const usage = ["P5", "P1", "P2", "P3", "P4", ...names.slice(5, 49), "New", ...names.slice(49, 59)]

    const result = compare(usage, names)

    assert.deepEqual(result.top[0], { name: "P5", position: 1, before: 5, percentage: 20.5, percentageBefore: 19.3 })
    assert.deepEqual([result.enteredMeta, result.leftMeta, result.enteredList, result.leftList], [["New"], ["P50"], ["New"], ["P60"]])
    assert.deepEqual(result.movers, [{ name: "P5", position: 1, before: 5 }])
    assert.deepEqual([result.previousDay, result.countedBefore], ["2026-12-25", 1000])
  })

  it("should list the changed parts of the default sets, ignoring secondary items and the order of the moves", () => {
    const changed = { P1: set({ items: ["Life Orb"], moves: ["D", "C", "B", "A"] }), P2: set({ items: ["Leftovers"], moves: ["A", "B", "C", "E"], nature: "Jolly", sps: { spe: 0 } }) }

    assert.deepEqual(compare(names, names, changed).sets, [{ name: "P2", parts: ["items", "moves", "nature", "sps"] }])
  })
})

describe("successEmail", () => {
  it("should summarize the changes", () => {
    const usage = ["P2", "P1", ...names.slice(2, 49), "New", ...names.slice(50)]
    const { subject, text, html } = successEmail({ environment: "dev", result: resultWith(compare(usage, names, { P1: set({ nature: "Jolly" }) })) })

    assert.equal(subject, "[dev] Meta M-D atualizado: 1 torneio novo")
    assert.match(text, /- 1\.100 times contados \(antes: 1\.000\)/)
    assert.match(text, /- Próxima atualização do meta: 29\/12\/2026/)
    assert.match(text, /- 1º P2: 20,5% \(\+1,2, era 2º\)/)
    assert.match(text, /Grupo Meta \(top 50\)\n- Entram: New\n- Saem: P50/)
    assert.match(text, /- P1: nature/)
    assert.match(html, /Cup &lt;1&gt; \(64 jogadores\)/)
  })

  it("should say when nothing changed and show the warnings", () => {
    const { subject, text } = successEmail({ environment: "prod", result: { ...resultWith(compare(names, names)), newTournaments: [], warnings: ["Ladder unavailable"] } })

    assert.equal(subject, "Meta M-D atualizado: 0 torneios novos, 1 aviso")
    assert.match(text, /Mudanças\n- Nenhuma desde a versão de 25\/12\/2026\./)
    assert.match(text, /Avisos\n- Ladder unavailable/)
    assert.doesNotMatch(text, /Torneios novos/)
  })

  it("should tell only about the teams on a day without a new meta", () => {
    const { subject, text } = successEmail({
      environment: "prod",
      result: { regulation: "M-D", metaPublished: false, nextUpdate: "2026-12-29", tournaments: 212, newTournaments: [{ name: "Weekly", players: 64 }], published: { teams: 60, tournaments: 1 }, own: 399, warnings: [] }
    })

    assert.equal(subject, "Teams M-D: 60 times novos")
    assert.equal(text, "Dados\n- 1 torneio novo do Limitless (212 no total)\n- 60 times novos na página Teams, de 1 torneio\n- Hoje não é dia de atualizar o meta. Próxima atualização: 29/12/2026\n\nTorneios novos\n- Weekly (64 jogadores)")
  })

  it("should show the warnings when the teams could not be added on a day without a new meta", () => {
    const { subject, text } = successEmail({ environment: "prod", result: { regulation: "M-D", metaPublished: false, nextUpdate: "2026-12-29", tournaments: 212, newTournaments: [], published: null, own: 399, warnings: ["Teams offline"] } })

    assert.equal(subject, "Teams M-D: 0 times novos, 1 aviso")
    assert.match(text, /Avisos\n- Teams offline/)
  })

  it("should work in the first generation", () => {
    const changes = metaChanges({ meta: { usage: ["P1"], sets: {} }, status: statusOf(["P1"], 20.5, 1100), previousMeta: null, previousStatus: null })

    assert.match(successEmail({ environment: "prod", result: resultWith(changes) }).text, /Primeira geração/)
  })
})

describe("runAndNotify", () => {
  const result = resultWith(compare(names, names))
  const options = overrides => ({ run: async () => result, level: "all", environment: "dev", regulation: "M-D", logGroup: "/aws/lambda/x", remainingMs: 60000, warn: assert.fail, ...overrides })
  const collect = () => {
    const emails = []

    return { emails, send: async email => emails.push(email) }
  }

  for (const [level, successes, failures] of [
    ["all", 1, 1],
    ["errors", 0, 1],
    ["off", 0, 0]
  ]) {
    it(`should respect the level ${level}`, async () => {
      const success = collect()
      const failure = collect()

      await runAndNotify(options({ level, send: success.send }))
      await assert.rejects(runAndNotify(options({ level, send: failure.send, run: async () => Promise.reject(new Error("503")) })), { message: "503" })

      assert.deepEqual([success.emails.length, failure.emails.length], [successes, failures])
    })
  }

  it("should tell what failed", () => {
    const { subject, text } = failureEmail({ environment: "dev", regulation: "M-D", error: new Error("Meta not published: only 20 teams"), logGroup: "/aws/lambda/x" })

    assert.equal(subject, "[dev] Meta M-D FALHOU")
    assert.match(text, /only 20 teams[\s\S]*última versão boa[\s\S]*\/aws\/lambda\/x/)
  })

  it("should email before the Lambda runs out of time", async () => {
    const { emails, send } = collect()

    await assert.rejects(runAndNotify(options({ send, remainingMs: 30010, run: () => new Promise(() => {}) })), { message: "The generation did not finish in time" })

    assert.equal(emails.length, 1)
  })

  it("should not fail the generation when the email fails", async () => {
    const warnings = []

    assert.equal(await runAndNotify(options({ send: async () => Promise.reject(new Error("SES")), warn: message => warnings.push(message) })), result)
    assert.deepEqual(warnings, ["Email not sent: SES"])
  })
})
