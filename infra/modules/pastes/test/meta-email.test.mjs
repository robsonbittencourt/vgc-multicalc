import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { metaChanges } from "../lambda/meta/changes.mjs"
import { dailyEmail } from "../lambda/meta/email.mjs"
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

const resultWith = changes => ({ regulation: "M-D", metaPublished: true, nextUpdate: "2026-12-29", tournaments: 212, counted: 1100, showdown: null, changes, warnings: [] })
const quietDay = { regulation: "M-D", metaPublished: false, nextUpdate: "2026-12-29", warnings: [] }
const source = overrides => ({ label: "VGCPastes", added: 0, updated: 0, hidden: 0, postponed: 0, notes: [], problems: [], ...overrides })
const collectionOf = (...sources) => ({ day: "2026-12-26", sources })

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

describe("dailyEmail", () => {
  const email = options => dailyEmail({ environment: "prod", regulation: "M-D", result: quietDay, collection: collectionOf(), logGroup: "/aws/lambda/x", ...options })

  it("should summarize the teams and the changes of the meta", () => {
    const usage = ["P2", "P1", ...names.slice(2, 49), "New", ...names.slice(50)]
    const { subject, text, html } = email({
      environment: "dev",
      result: resultWith(compare(usage, names, { P1: set({ nature: "Jolly" }) })),
      collection: collectionOf(source({ added: 2, updated: 1, hidden: 1, postponed: 3, notes: ["MD1 corrigido"] }), source({ label: "Limitless", added: 60, tournaments: [{ name: "Cup <1>", players: 64 }] }), source({ label: "Circuit" }))
    })

    assert.equal(subject, "[dev] Meta M-D atualizado, 62 times novos")
    assert.match(text, /Times\n- VGCPastes: 2 novos, 1 atualizado, 1 escondido, 3 para amanhã\n- Limitless: 60 novos\n\n/)
    assert.match(text, /Observações\n- VGCPastes: MD1 corrigido/)
    assert.match(text, /- 1\.100 times contados \(antes: 1\.000\), de 212 torneios/)
    assert.match(text, /- Próxima atualização: 29\/12\/2026/)
    assert.match(text, /- 1º P2: 20,5% \(\+1,2, era 2º\)/)
    assert.match(text, /Grupo Meta \(top 50\)\n- Entram: New\n- Saem: P50/)
    assert.match(text, /- P1: nature/)
    assert.match(html, /Cup &lt;1&gt; \(64 jogadores\)/)
  })

  it("should tell only about the teams on a day without a new meta", () => {
    const { subject, text } = email({ collection: collectionOf(source({ added: 1 })) })

    assert.equal(subject, "Teams: 1 time novo")
    assert.equal(text, "Times\n- VGCPastes: 1 novo\n\nMeta\n- Próxima atualização: 29/12/2026")
  })

  it("should count and show the problems of the collection and of the meta", () => {
    const { subject, text } = email({ result: { ...resultWith(compare(names, names)), warnings: ["Ladder unavailable"] }, collection: collectionOf(source({ problems: ["503"] })) })

    assert.equal(subject, "Meta M-D atualizado, 0 times novos, 2 problemas")
    assert.match(text, /Problemas\n- VGCPastes: 503\n- Ladder unavailable\n\nTimes\n- Nada novo\./)
    assert.match(text, /Mudanças\n- Nenhuma desde a versão de 25\/12\/2026\./)
  })

  it("should tell when the collection did not finish", () => {
    const { subject, text } = email({ collection: null })

    assert.equal(subject, "Teams: 0 times novos, 1 problema")
    assert.match(text, /A busca de times de hoje não terminou/)
  })

  it("should work in the first generation", () => {
    const changes = metaChanges({ meta: { usage: ["P1"], sets: {} }, status: statusOf(["P1"], 20.5, 1100), previousMeta: null, previousStatus: null })

    assert.match(email({ result: resultWith(changes) }).text, /Primeira geração/)
  })

  it("should tell what failed", () => {
    const { subject, text } = email({ environment: "dev", result: undefined, error: new Error("Meta not published: only 20 teams") })

    assert.equal(subject, "[dev] Meta M-D FALHOU")
    assert.match(text, /only 20 teams[\s\S]*última versão boa[\s\S]*\/aws\/lambda\/x/)
  })
})

describe("runAndNotify", () => {
  const result = resultWith(compare(names, names))
  const options = overrides => ({ run: async () => result, level: "all", environment: "dev", regulation: "M-D", logGroup: "/aws/lambda/x", remainingMs: 60000, warn: assert.fail, readCollection: async () => collectionOf(), ...overrides })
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

  it("should send the problems of the collection when only problems are wanted", async () => {
    const { emails, send } = collect()

    await runAndNotify(options({ level: "errors", send, readCollection: async () => null }))

    assert.equal(emails.length, 1)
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
