import { getMoveset } from "@data/moveset-data"
import { registerUiTexts, translateTo } from "@app/i18n/ui-text"
import { UI_TEXTS as UI_ES } from "@app/i18n/es/ui"
import { UI_TEXTS as UI_FR } from "@app/i18n/fr/ui"
import { buildSharedTeamFromText, PasteTextOptions, unknownPokemonList } from "@store/paste/paste-from-text"
import { UnknownPokemonError } from "@store/user-data/pokepaste-import"

describe("buildSharedTeamFromText", () => {
  const options: PasteTextOptions = { useSpsMode: true, includePoints: true }
  const incineroar = "Incineroar @ Sitrus Berry\nAbility: Intimidate\nEVs: 32 HP / 2 Def / 32 SpD\nCareful Nature\n- Fake Out\n- Knock Off\n- Flare Blitz\n- Parting Shot"
  const incineroarExport = "Incineroar @ Sitrus Berry\nAbility: Intimidate\nLevel: 50\nEVs: 32 HP / 2 Def / 32 SpD\nCareful Nature\n- Fake Out\n- Knock Off\n- Flare Blitz\n- Parting Shot\n"

  it("should build the paste from the Showdown text", async () => {
    const team = await buildSharedTeamFromText("Sun Balance", incineroar, options)

    expect(team).toEqual({ kind: "team", version: 1, useSpsMode: true, name: "Sun Balance", showdown: incineroarExport })
  })

  it("should give a Pokémon without an item its default item", async () => {
    const team = await buildSharedTeamFromText("", "Archaludon\nAbility: Stamina\n- Electro Shot", options)

    expect(team.showdown.split("\n")[0]).toBe(`Archaludon @ ${getMoveset("Archaludon")!.items[0]}`)
  })

  it("should keep a Pokémon without an item when the default items are off", async () => {
    const team = await buildSharedTeamFromText("", "Archaludon\nAbility: Stamina\n- Electro Shot\n\nIncineroar @ Sitrus Berry\n- Fake Out", { ...options, defaultItems: false })

    expect(team.showdown.split("\n").filter(line => line.includes("@"))).toEqual(["Archaludon @ (none)", "Incineroar @ Sitrus Berry"])
  })

  it("should read EVs and leave the spreads out when asked", async () => {
    const team = await buildSharedTeamFromText("", incineroar.replace("32 HP / 2 Def / 32 SpD", "252 HP / 12 Def / 252 SpD"), { ...options, useSpsMode: false, includePoints: false })

    expect(team).toEqual({ kind: "team", version: 1, useSpsMode: false, showdown: incineroarExport.replace("EVs: 32 HP / 2 Def / 32 SpD\n", "") })
  })

  it("should keep the tera type only of the Pokémon that declare one in the text", async () => {
    const text = `${incineroar.replace("Ability: Intimidate", "Ability: Intimidate\nTera Type: Grass")}\n\nAmoonguss @ Rocky Helmet\nAbility: Regenerator\n- Spore`

    const team = await buildSharedTeamFromText("", text, options)

    expect(team.showdown).toBe(`${incineroarExport.replace("Level: 50\n", "Level: 50\nTera Type: Grass\n")}\nAmoonguss @ Rocky Helmet\nAbility: Regenerator\nLevel: 50\nCalm Nature\n- Spore\n`)
  })

  it("should reject a text without Pokémon", async () => {
    await expect(buildSharedTeamFromText("", "\n\n", options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: "Add at least one Pokémon in the Showdown format." })
  })

  it("should reject more than 6 Pokémon", async () => {
    const text = Array.from({ length: 7 }, () => incineroar).join("\n\n")

    await expect(buildSharedTeamFromText("", text, options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: "A paste has at most 6 Pokémon." })
  })

  it("should reject a team name over 100 characters", async () => {
    await expect(buildSharedTeamFromText("x".repeat(101), incineroar, options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: "The team name has more than 100 characters." })
  })

  it("should reject a team name with a link", async () => {
    await expect(buildSharedTeamFromText("Free stuff at https://example.com", incineroar, options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: "The team name cannot have links." })
    await expect(buildSharedTeamFromText("join discord.gg/abc", incineroar, options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: "The team name cannot have links." })
  })

  it("should accept a team name with dots that is not a link", async () => {
    const team = await buildSharedTeamFromText("Mr. Mime Trick Room v1.2", incineroar, options)

    expect(team.name).toBe("Mr. Mime Trick Room v1.2")
  })

  it("should tell which unit has invalid spreads", async () => {
    const evs = incineroar.replace("32 HP / 2 Def / 32 SpD", "252 HP / 12 Def / 252 SpD")

    await expect(buildSharedTeamFromText("", evs, options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: "Invalid SPs. Check the spreads and the SP/EV option." })
    await expect(buildSharedTeamFromText("", evs.replace("252 HP", "400 HP").replace("252 SpD", "400 SpD"), { ...options, useSpsMode: false })).rejects.toMatchObject({
      name: "InvalidPasteTextError",
      message: "Invalid EVs. Check the spreads and the SP/EV option."
    })
  })

  it("should name the Pokémon that the calc does not know", async () => {
    const text = `${incineroar}\n\nMissingno @ Leftovers\n- Tackle\n\nPikachuu @ Light Ball\n- Thunderbolt`

    await expect(buildSharedTeamFromText("", text, options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: "Unknown Pokémon: Missingno, Pikachuu. Check the names." })
  })

  it("should point out the names that are not written exactly as in the data", async () => {
    const text = "Incineroar @ SitrusBerry\nAbility: Intimidate\nEVs: 32 HP / 2 Def / 32 SpD\nCareful Nature\n- Fakeout"

    await expect(buildSharedTeamFromText("", text, options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: 'Unknown names — Incineroar: item "SitrusBerry", move "Fakeout". Check the names.' })
  })

  it("should point out a set without a Pokémon name", async () => {
    await expect(buildSharedTeamFromText("", "@ Leftovers\n- Tackle", options)).rejects.toMatchObject({ name: "InvalidPasteTextError", message: "Unknown Pokémon: (no name). Check the names." })
  })

  it("should describe the error in the given language", async () => {
    registerUiTexts("es", UI_ES)

    const error = await buildSharedTeamFromText("", "Incineroar @ SitrusBerry\n- Fakeout", options).catch(e => e)

    expect(error.describe(translateTo("es"))).toBe('Nombres desconocidos: Incineroar: objeto "SitrusBerry", movimiento "Fakeout". Revisa los nombres.')
  })

  it("should describe the invalid spreads with the unit of the points in the given language", async () => {
    registerUiTexts("fr", UI_FR)
    const evs = incineroar.replace("32 HP / 2 Def / 32 SpD", "252 HP / 12 Def / 252 SpD")

    const error = await buildSharedTeamFromText("", evs, options).catch(e => e)

    expect(error.describe(translateTo("fr"))).toBe("SP invalides. Vérifiez les répartitions et l’option SP/EV.")
  })

  it("should let an unexpected failure through", async () => {
    await expect(buildSharedTeamFromText("", null as unknown as string, options)).rejects.toBeInstanceOf(TypeError)
  })
})

describe("unknownPokemonList", () => {
  it("should list the unknown names in the order of the text", () => {
    expect(unknownPokemonList(new UnknownPokemonError(["Garchompp", " "]))).toBe("Unknown Pokémon: Garchompp, (no name)")
  })

  it("should translate the list to the given language", () => {
    registerUiTexts("es", UI_ES)

    expect(unknownPokemonList(new UnknownPokemonError(["Garchompp", " "]), translateTo("es"))).toBe("Pokémon desconocidos: Garchompp, (sin nombre)")
  })
})
