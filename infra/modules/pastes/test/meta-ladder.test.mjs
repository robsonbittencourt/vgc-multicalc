import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { ladderData } from "../lambda/meta/ladder.mjs"
import { memoryStore } from "./fixtures/memory-store.mjs"

const row = (category, percentage, fields) => ({ category, percentage_value: percentage, name: "", ...fields })
const rows = [
  row("stat_alignment", 88.4, { name: "Adamant" }),
  row("held_item", 78.2, { name: "Leftovers" }),
  row("move", 97.7, { name: "Iron Head" }),
  row("teammate", null, { name: "Rillaboom" }),
  row("stat_points", 14.7, { hp_points: 32, attack_points: 32, defense_points: 0, sp_atk_points: 0, sp_def_points: 2, speed_points: 0 })
]

describe("ladderData", () => {
  it("should download only the ranked Pokémon, using the ladder ids, and keep the result", async () => {
    const store = memoryStore()
    const requested = []
    const getJson = async url => {
      requested.push(url.split("/api/")[1])

      return url.includes("rankings") ? { rankings: [{ showdownId: "aegislash" }, { showdownId: "rillaboom" }] } : { rows }
    }

    const result = await ladderData({ store, pokemon: ["Aegislash-Shield", "Aegislash-Shield", "Vivillon"], day: "2026-12-26", getJson, warn: assert.fail })

    assert.deepEqual(requested, ["rankings?format=Doubles", "battle/Doubles/aegislash"])
    assert.deepEqual(result, {
      day: "2026-12-26",
      ranking: ["aegislash", "rillaboom"],
      pokemon: {
        aegislashshield: {
          natures: [{ name: "Adamant", percentage: 88.4 }],
          items: [{ name: "Leftovers", percentage: 78.2 }],
          moves: [{ name: "Iron Head", percentage: 97.7 }],
          spreads: [{ percentage: 14.7, sps: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 } }]
        }
      }
    })
    assert.deepEqual(store.files["meta/ladder.json"], result)
  })

  it("should not download twice in the same day", async () => {
    const saved = { day: "2026-12-26", ranking: [], pokemon: {} }

    assert.deepEqual(await ladderData({ store: memoryStore({ "meta/ladder.json": saved }), pokemon: [], day: "2026-12-26", getJson: assert.fail, warn: assert.fail }), saved)
  })

  it("should use the last saved data, with a warning, when the ladder is unavailable", async () => {
    const saved = { day: "2026-12-24", ranking: ["rillaboom"], pokemon: {} }
    const store = memoryStore({ "meta/ladder.json": saved })
    const warnings = []

    const result = await ladderData({ store, pokemon: ["Rillaboom"], day: "2026-12-26", getJson: async () => Promise.reject(new Error("503")), warn: message => warnings.push(message) })

    assert.deepEqual(result, saved)
    assert.deepEqual(warnings, ["Ladder unavailable (503), using the data of 2026-12-24"])
  })

  it("should fail when there is nothing saved", async () => {
    await assert.rejects(ladderData({ store: memoryStore(), pokemon: [], day: "2026-12-26", getJson: async () => Promise.reject(new Error("503")), warn: assert.fail }), { message: "503" })
  })
})
