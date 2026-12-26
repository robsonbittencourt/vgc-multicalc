import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { publishProblem } from "../lambda/meta/guard.mjs"

const names = Array.from({ length: 40 }, (_, index) => `Pokemon ${index}`)
const withChanges = count => [...Array.from({ length: count }, (_, index) => `New ${index}`), ...names].slice(0, 40)

describe("publishProblem", () => {
  it("should block a regulation with less than 500 teams, even in the first run", () => {
    assert.equal(publishProblem({ counted: 499, usage: names }, null), "only 499 teams")
    assert.equal(publishProblem({ counted: 500, usage: names }, null), null)
  })

  it("should block when more than 20% of the teams disappear", () => {
    const previous = { counted: 1000, usage: names }

    assert.equal(publishProblem({ counted: 799, usage: names }, previous), "teams dropped from 1000 to 799")
    assert.equal(publishProblem({ counted: 800, usage: names }, previous), null)
  })

  it("should block when more than 6 Pokémon enter the top 30", () => {
    const previous = { counted: 1000, usage: names }

    assert.equal(publishProblem({ counted: 1000, usage: withChanges(7) }, previous), "7 new Pokémon in the top 30")
    assert.equal(publishProblem({ counted: 1000, usage: withChanges(6) }, previous), null)
  })
})
