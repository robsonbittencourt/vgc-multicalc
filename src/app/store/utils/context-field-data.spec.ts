import { contextFieldData } from "@store/utils/context-field-data"

describe("contextFieldData", () => {
  it("should return the field saved for the context", () => {
    const result = contextFieldData({ simple: { weather: "Rain" } }, "simple")

    expect(result).toEqual({ weather: "Rain" })
  })

  it("should fall back to the field saved before the multi calc screens were split for Team vs Many", () => {
    const result = contextFieldData({ multi: { weather: "Sun" } }, "team-vs-many")

    expect(result).toEqual({ weather: "Sun" })
  })

  it("should not fall back for Many vs Team", () => {
    const result = contextFieldData({ multi: { weather: "Sun" } }, "many-vs-team")

    expect(result).toBeNull()
  })

  it("should return null when there are no saved fields", () => {
    expect(contextFieldData(undefined, "team-vs-many")).toBeNull()
    expect(contextFieldData(null, "simple")).toBeNull()
  })
})
