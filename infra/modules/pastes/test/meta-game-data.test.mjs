import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { readGameData } from "../lambda/meta/game-data.mjs"
import { memoryStore } from "./fixtures/memory-store.mjs"
import { gameData } from "./fixtures/meta-game-data.mjs"

describe("readGameData", () => {
  it("should read the data published by the site", async () => {
    assert.deepEqual(await readGameData(memoryStore({ "meta/game-data.json": gameData })), gameData)
  })

  it("should fail when the site did not publish the data", async () => {
    await assert.rejects(readGameData(memoryStore({})), { message: "meta/game-data.json not found: deploy the site to publish it" })
  })
})
