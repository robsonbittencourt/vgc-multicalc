import { basePowerLabel } from "@features/pokemon-build/utils/base-power-label"

describe("basePowerLabel", () => {
  it("should show the base power as a number", () => {
    expect(basePowerLabel(150)).toBe("150")
  })

  it("should show a dash when the move has no base power of its own", () => {
    expect(basePowerLabel(undefined)).toBe("—")
  })
})
