import { pokemonTableData } from "@app/features/pokemon-build/tables/pokemon-table/pokemon-table-data"
import { currentMeta } from "@data/meta"
import { NAMES as NAMES_ES } from "@data/i18n/es"
import { registerNames } from "@data/i18n/localized-names"

describe("pokemonTableData", () => {
  const usage = currentMeta().usage

  beforeAll(() => registerNames("es", NAMES_ES))

  it("should return the groups in the expected order", () => {
    const result = pokemonTableData(false, "en", usage)

    expect(result.map(group => group.group)).toEqual(["Meta", "Low usage", "Regular"])
  })

  it("should only include the available Pokémon when all Pokémon are not allowed", () => {
    const result = pokemonTableData(false, "en", usage)

    expect(result.map(group => group.data.length)).toEqual([50, 75, 281])
  })

  it("should include every Pokémon in the regular group when all Pokémon are allowed", () => {
    const result = pokemonTableData(true, "en", usage)

    expect(result.find(group => group.group === "Regular")!.data.length).toBe(1201)
  })

  it("should not change the curated groups when all Pokémon are allowed", () => {
    const result = pokemonTableData(true, "en", usage)

    expect(result.find(group => group.group === "Meta")!.data.length).toBe(50)
    expect(result.find(group => group.group === "Low usage")!.data.length).toBe(75)
  })

  it("should order the Meta group by the top usage of the regulation", () => {
    const result = pokemonTableData(false, "en", usage)

    const metaNames = result.find(group => group.group === "Meta")!.data.map(pokemon => pokemon.name)

    expect(metaNames.slice(0, 4)).toEqual(usage.slice(0, 4))
  })

  it("should order alphabetically the Pokémon that are outside the top usage", () => {
    const result = pokemonTableData(false, "en", usage)

    const outsideTopUsage = result
      .find(group => group.group === "Regular")!
      .data.map(pokemon => pokemon.name)
      .filter(name => !usage.includes(name))

    expect(outsideTopUsage).toEqual([...outsideTopUsage].sort((a, b) => a.localeCompare(b)))
  })

  it("should describe a Pokémon with its types, abilities and base stats", () => {
    const result = pokemonTableData(false, "en", usage)

    const incineroar = result.flatMap(group => group.data).find(pokemon => pokemon.name === "Incineroar")

    expect(incineroar).toEqual({
      name: "Incineroar",
      label: "Incineroar",
      types: ["Fire", "Dark"],
      abilities: ["Blaze", "Intimidate"],
      hp: 95,
      atk: 115,
      def: 90,
      spa: 80,
      spd: 90,
      spe: 60,
      bst: 530,
      group: "Meta"
    })
  })

  it("should translate the name and the abilities of a Pokémon to the selected language", () => {
    const result = pokemonTableData(false, "es", usage)

    const incineroar = result.flatMap(group => group.data).find(pokemon => pokemon.name === "Incineroar")!
    const rotom = result.flatMap(group => group.data).find(pokemon => pokemon.name === "Rotom-Wash")!

    expect([incineroar.label, incineroar.abilities]).toEqual(["Incineroar", ["Mar Llamas", "Intimidación"]])
    expect([rotom.label, rotom.abilities]).toEqual(["Rotom-Lavado", ["Levitación"]])
  })

  it("should sum the base stats into the bst of every Pokémon", () => {
    const result = pokemonTableData(false, "en", usage)

    const wrongBst = result.flatMap(group => group.data).filter(pokemon => pokemon.hp + pokemon.atk + pokemon.def + pokemon.spa + pokemon.spd + pokemon.spe !== pokemon.bst)

    expect(wrongBst).toEqual([])
  })

  it("should never leave a Pokémon without a group", () => {
    const result = pokemonTableData(true, "en", usage)

    const ungrouped = result.flatMap(group => group.data).filter(pokemon => !pokemon.group)

    expect(ungrouped).toEqual([])
  })

  it("should group and order the Pokémon by the given usage list", () => {
    const names = Array.from({ length: 50 }, (_, index) => usage[index + 60])
    const newUsage = ["Bulbasaur", ...names.slice(0, 49), "Incineroar", "Abomasnow"]

    const result = pokemonTableData(true, "en", newUsage)

    expect(result.find(group => group.group === "Meta")!.data.map(pokemon => pokemon.name)).toEqual(newUsage.slice(0, 50))
    expect(result.find(group => group.group === "Low usage")!.data.map(pokemon => pokemon.name)).toEqual(["Incineroar", "Abomasnow"])
  })
})
