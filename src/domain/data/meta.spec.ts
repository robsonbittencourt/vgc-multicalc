import { EMBEDDED_META } from "@data/embedded-meta"
import { applyMeta, currentMeta, Meta, parseMeta, speedStatisticsOf, topUsageOf } from "@data/meta"
import { currentMovesets, getMoveset, MOVESETS } from "@data/moveset-data"
import { getPokemonMoveset } from "@data/pokemon-moveset"

function published(): Meta {
  return {
    regulation: "M-D",
    generatedAt: "2026-12-27",
    usage: ["Garchomp", "Incineroar"],
    sets: { Garchomp: { ability: "Rough Skin", nature: "Jolly", teraType: "Fire", sps: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 }, moves: ["Dragon Claw"], items: ["Choice Scarf"] } },
    metaMoves: { Garchomp: { moves: ["Dragon Claw", "Rock Slide"], items: ["Choice Scarf"] } },
    speed: { Garchomp: { ...EMBEDDED_META.speed["Garchomp"], choiceScarfPercentage: 57 } }
  }
}

describe("meta", () => {
  afterEach(() => applyMeta(EMBEDDED_META))

  describe("embedded meta", () => {
    it("is used until a published meta arrives", () => {
      expect(currentMeta()).toBe(EMBEDDED_META)
      expect(currentMovesets()).toEqual(MOVESETS)
    })

    it("only has Pokémon known by the site", () => {
      expect(parseMeta(EMBEDDED_META)).toEqual(EMBEDDED_META)
    })
  })

  describe("applyMeta", () => {
    it("replaces the default set of the published Pokémon and keeps the others", () => {
      const meta = published()

      applyMeta(meta)

      expect(currentMeta()).toBe(meta)
      expect(getMoveset("Garchomp")).toBe(meta.sets["Garchomp"])
      expect(currentMovesets()["Garchomp"]).toBe(meta.sets["Garchomp"])
      expect(getMoveset("Incineroar")).toBe(MOVESETS["Incineroar"])
    })

    it("replaces the meta moves and items of the published Pokémon and keeps the learnset", () => {
      const learnset = getPokemonMoveset("Garchomp")!.learnset
      const incineroar = getPokemonMoveset("Incineroar")

      applyMeta(published())

      expect(getPokemonMoveset("Garchomp")).toEqual({ learnset, metaMoves: ["Dragon Claw", "Rock Slide"], metaItems: ["Choice Scarf"] })
      expect(getPokemonMoveset("Incineroar")).toBe(incineroar)
    })
  })

  describe("data by regulation", () => {
    it("returns the usage and the speed statistics of the regulation of the meta", () => {
      const meta = published()

      expect(topUsageOf(meta, "MD")).toEqual(["Garchomp", "Incineroar"])
      expect(speedStatisticsOf(meta, "MD")).toBe(meta.speed)
    })

    it("returns nothing for another regulation", () => {
      expect(topUsageOf(published(), "ME")).toEqual([])
      expect(speedStatisticsOf(published(), "ME")).toEqual({})
    })
  })

  describe("parseMeta", () => {
    it("accepts a published meta", () => {
      expect(parseMeta(JSON.parse(JSON.stringify(published())))).toEqual(published())
    })

    it.each([
      ["null", null],
      ["a list", []],
      ["a text", "<html></html>"],
      ["no regulation", { ...published(), regulation: undefined }],
      ["no date", { ...published(), generatedAt: undefined }],
      ["an invalid usage", { ...published(), usage: {} }],
      ["invalid sets", { ...published(), sets: [] }],
      ["invalid meta moves", { ...published(), metaMoves: null }],
      ["invalid speed", { ...published(), speed: "fast" }],
      ["an empty usage", { ...published(), usage: [] }],
      ["only unknown Pokémon in the usage", { ...published(), usage: ["Missingno", 25] }]
    ])("rejects %s", (_, value) => {
      expect(parseMeta(value)).toBeNull()
    })

    it("leaves out the Pokémon that the site does not know", () => {
      const { usage, sets, metaMoves, speed } = published()
      const value = {
        ...published(),
        usage: ["Missingno", ...usage],
        sets: { ...sets, Missingno: sets["Garchomp"] },
        metaMoves: { ...metaMoves, Missingno: metaMoves["Garchomp"] },
        speed: { ...speed, Missingno: speed["Garchomp"] }
      }

      expect(parseMeta(value)).toEqual(published())
    })

    it.each([
      ["is not an object", null],
      ["has no SPs", { sps: undefined }],
      ["has an unknown ability", { ability: "Unknown" }],
      ["has an ability that is not a text", { ability: 1 }],
      ["has an unknown nature", { nature: "Unknown" }],
      ["has an unknown move", { moves: ["Dragon Claw", "Unknown"] }],
      ["has no moves", { moves: [] }],
      ["has moves that are not a list", { moves: "Dragon Claw" }],
      ["has an unknown item", { items: ["Unknown"] }]
    ])("leaves out a set that %s", (_, change) => {
      const set = change && { ...published().sets["Garchomp"], ...change }

      expect(parseMeta({ ...published(), sets: { Garchomp: set } })!.sets).toEqual({})
    })

    it.each([
      ["is not an object", []],
      ["has an unknown move", { moves: ["Unknown"], items: [] }],
      ["has an unknown item", { moves: [], items: ["Unknown"] }]
    ])("leaves out the meta moves when the entry %s", (_, entry) => {
      expect(parseMeta({ ...published(), metaMoves: { Garchomp: entry } })!.metaMoves).toEqual({})
    })

    it.each([
      ["is not an object", null],
      ["has no statistics", { baseSpeed: 102 }]
    ])("leaves out the speed data when the entry %s", (_, entry) => {
      expect(parseMeta({ ...published(), speed: { Garchomp: entry } })!.speed).toEqual({})
    })
  })
})
