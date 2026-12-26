import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { isPublicationDay, nextPublication, publicationDue } from "../lambda/meta/publication.mjs"

const start = "2026-12-02"

describe("isPublicationDay", () => {
  for (const [day, expected] of [
    ["2026-12-02", true],
    ["2026-12-14", true],
    ["2026-12-16", false],
    ["2026-12-19", true],
    ["2026-12-21", false],
    ["2026-12-22", true]
  ]) {
    it(`should ${expected ? "publish" : "not publish"} on ${day}`, () => {
      assert.equal(isPublicationDay(day, start), expected)
    })
  }

  it("should publish every day until the 14th day of the regulation", () => {
    assert.deepEqual([isPublicationDay("2026-12-16", "2026-12-03"), isPublicationDay("2026-12-16", "2026-12-02")], [true, false])
  })
})

describe("publicationDue", () => {
  for (const [description, day, lastPublished, expected] of [
    ["publish when there is no version yet", "2026-12-27", undefined, true],
    ["publish on a publication day", "2026-12-29", "2026-12-26", true],
    ["publish again on the same publication day", "2026-12-29", "2026-12-29", true],
    ["wait when the last publication worked", "2026-12-28", "2026-12-26", false],
    ["publish when the last publication failed", "2026-12-28", "2026-12-22", true],
    ["wait after a late publication", "2026-12-28", "2026-12-27", false]
  ]) {
    it(`should ${description}`, () => {
      assert.equal(publicationDue({ day, start, lastPublished }), expected)
    })
  }
})

describe("nextPublication", () => {
  for (const [now, expected] of [
    ["2026-12-05T09:00:20.000Z", "2026-12-06T09:10:00.000Z"],
    ["2026-12-15T09:00:20.000Z", "2026-12-19T09:10:00.000Z"],
    ["2026-12-26T09:00:20.000Z", "2026-12-29T09:10:00.000Z"],
    ["2026-12-29T09:00:20.000Z", "2027-01-02T09:10:00.000Z"],
    ["2026-12-29T03:00:00.000Z", "2026-12-29T09:10:00.000Z"]
  ]) {
    it(`should be ${expected} at ${now}`, () => {
      assert.equal(nextPublication(new Date(now), start).toISOString(), expected)
    })
  }
})
