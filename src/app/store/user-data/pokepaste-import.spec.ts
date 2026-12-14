import { MOVESETS } from "@data/moveset-data"
import { Status } from "@multicalc/model"
import { InvalidNamesError } from "@store/user-data/import-name-validation"
import { InvalidSpsError, parsePokepasteText, UnknownPokemonError } from "@store/user-data/pokepaste-import"

describe("parsePokepasteText", () => {
  const togepi = "Togepi @ Leftovers\nAbility: Serene Grace\nTera Type: Fairy\nEVs: 32 HP / 32 SpA\nModest Nature\n- Dazzling Gleam"

  it("should read the team name from the paste header", async () => {
    const { name } = await parsePokepasteText(`=== [gen9vgc2024] My Team ===\n\n${togepi}`, false)

    expect(name).toBe("My Team")
  })

  it("should treat the placeholder Untitled header as no team name", async () => {
    const { name } = await parsePokepasteText(`=== [gen9vgc2024] Untitled ===\n\n${togepi}`, false)

    expect(name).toBe("")
  })

  it("should fall back to an empty team name when the paste has no header", async () => {
    const { name } = await parsePokepasteText(togepi, false)

    expect(name).toBe("")
  })

  it("should collapse an accented alternative form to its base form", async () => {
    const paste = "Flabébé-Blue (F) @ Leftovers\nAbility: Flower Veil\nTera Type: Fairy\nEVs: 252 HP / 252 SpA\nModest Nature\n- Alluring Voice\n- Chilling Water\n- Baton Pass\n- Calm Mind"

    const { pokemon } = await parsePokepasteText(paste, false)

    expect(pokemon.length).toBe(1)
    expect(pokemon[0].name).toBe("Flabe\u0301be\u0301")
  })

  it("should import a Pokémon with the status of the orb it holds", async () => {
    const paste = "Zangoose @ Toxic Orb\nAbility: Toxic Boost\n- Facade\n\nUrsaluna @ Flame Orb\nAbility: Guts\n- Facade"

    const { pokemon } = await parsePokepasteText(paste, true)

    expect(pokemon[0].status).toBe(Status.BADLY_POISON)
    expect(pokemon[0].toxicCounter).toBe(1)
    expect(pokemon[1].status).toBe(Status.BURN)
  })

  it("should import a Primal exported by Showdown keeping its form, Orb and ability", async () => {
    const paste = "Kyogre-Primal @ Blue Orb\nAbility: Primordial Sea\nLevel: 50\n- Ancient Power\n- Aqua Tail\n- Avalanche\n- Blizzard"

    const { pokemon } = await parsePokepasteText(paste, false)

    expect(pokemon[0].name).toBe("Kyogre-Primal")
    expect(pokemon[0].item).toBe("Blue Orb")
    expect(pokemon[0].ability.name).toBe("Primordial Sea")
  })

  it("should give a Primal its own Orb when the paste declares another item", async () => {
    const paste = "Groudon-Primal @ Leftovers\nAbility: Desolate Land\n- Precipice Blades"

    const { pokemon } = await parsePokepasteText(paste, false)

    expect(pokemon[0].item).toBe("Red Orb")
  })

  it("should keep a base form holding its Orb as the base form", async () => {
    const paste = "Kyogre @ Blue Orb\nAbility: Drizzle\n- Water Spout"

    const { pokemon } = await parsePokepasteText(paste, false)

    expect(pokemon[0].name).toBe("Kyogre")
    expect(pokemon[0].ability.name).toBe("Drizzle")
  })

  it("should reject a paste with every species that the calc does not know", async () => {
    const error = await parsePokepasteText(`Missingno @ Leftovers\n- Tackle\n\n${togepi}\n\nPikachuu @ Light Ball\n- Thunderbolt`, false).catch(e => e)

    expect(error).toBeInstanceOf(UnknownPokemonError)
    expect(error.species).toEqual(["Missingno", "Pikachuu"])
    expect(error.message).toBe("Unknown Pokémon: Missingno, Pikachuu")
  })

  it("should reject a paste with names that are not written exactly as in the data", async () => {
    const paste = "Lucario @ LucarioniteZ\nAbility: Inner Focus\nLevel: 50\nEVs: 252 Atk / 4 SpD / 252 Spe\nJolly Nature\n- Close Combat\n- ExtremeSpeed\n- Meteor Mash\n- Protect\n\nChi Yu @ Choice Specs\nAbility: Beads of Ruin\n- Overheat"

    const error = await parsePokepasteText(paste, false).catch(e => e)

    expect(error).toBeInstanceOf(InvalidNamesError)
    expect(error.message).toBe('Unknown names — Lucario: item "LucarioniteZ", move "ExtremeSpeed"; Chi Yu: name "Chi Yu"')
  })

  it("should accept a paste written in another case and import it with the names of the data", async () => {
    const paste =
      "lucario @ lucarionite z\nAbility: inner focus\nLevel: 50\nEVs: 252 Atk / 4 SpD / 252 Spe\njolly Nature\n- close combat\n- extreme speed\n- meteor mash\n- protect\n\nzacian-crowned @ rusted sword\nAbility: intrepid sword\nTera Type: steel\n- behemoth blade"

    const { pokemon } = await parsePokepasteText(paste, false)

    expect(pokemon.map(p => p.name)).toEqual(["Lucario", "Zacian-Crowned"])
    expect(pokemon[0].item).toBe("Lucarionite Z")
    expect(pokemon[0].ability.name).toBe("Inner Focus")
    expect(pokemon[0].nature).toBe("Jolly")
    expect(pokemon[0].moveSet.moves.map(move => move.name)).toEqual(["Close Combat", "Extreme Speed", "Meteor Mash", "Protect"])
    expect(pokemon[1].item).toBe("Rusted Sword")
    expect(pokemon[1].teraType).toBe("Steel")
    expect(pokemon[1].boosts.atk).toBe(1)
  })

  it("should reject a paste whose values exceed the SP limit when SP mode is on", async () => {
    const paste = "Togepi @ Leftovers\nAbility: Serene Grace\nTera Type: Fairy\nEVs: 252 HP / 252 SpA\nModest Nature\n- Dazzling Gleam"

    await expect(parsePokepasteText(paste, true)).rejects.toBeInstanceOf(InvalidSpsError)
  })

  it("should accept a paste that spends the whole SP budget when SP mode is on", async () => {
    const paste = "Togepi @ Leftovers\nAbility: Serene Grace\nTera Type: Fairy\nEVs: 1 HP / 32 Def / 32 SpA / 1 SpD\nModest Nature\n- Dazzling Gleam"

    const { pokemon } = await parsePokepasteText(paste, true)

    expect(pokemon.length).toBe(1)
    expect(pokemon[0].sps.hp).toBe(1)
    expect(pokemon[0].sps.def).toBe(32)
    expect(pokemon[0].sps.spa).toBe(32)
    expect(pokemon[0].sps.spd).toBe(1)
  })

  it("should reject a paste whose single stat exceeds the SP limit per stat when SP mode is on", async () => {
    const paste = "Togepi @ Leftovers\nAbility: Serene Grace\nTera Type: Fairy\nEVs: 40 Atk / 20 Spe\nModest Nature\n- Dazzling Gleam"

    await expect(parsePokepasteText(paste, true)).rejects.toBeInstanceOf(InvalidSpsError)
  })

  it("should accept a paste with valid SP values when SP mode is on", async () => {
    const paste = "Togepi @ Leftovers\nAbility: Serene Grace\nTera Type: Fairy\nEVs: 32 HP / 32 SpA\nModest Nature\n- Dazzling Gleam"

    const { pokemon } = await parsePokepasteText(paste, true)

    expect(pokemon.length).toBe(1)
    expect(pokemon[0].sps.hp).toBe(32)
    expect(pokemon[0].sps.spa).toBe(32)
  })

  describe("defaults for fields the paste omits", () => {
    const miloticWithoutEvs = "Milotic @ Leftovers\nAbility: Competitive\nModest Nature\n- Ice Beam\n- Scald\n- Icy Wind\n- Protect"

    it("should keep the nature declared in the paste when the paste has no EVs", async () => {
      const { pokemon } = await parsePokepasteText(miloticWithoutEvs, true)

      expect(pokemon[0].nature).toBe("Modest")
    })

    it("should keep the EVs zeroed when the paste has no EVs", async () => {
      const { pokemon } = await parsePokepasteText(miloticWithoutEvs, true)

      expect(pokemon[0].sps).toEqual({ hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 })
    })

    it("should fill the nature from the default set when the paste declares no nature", async () => {
      const paste = "Milotic @ Leftovers\nAbility: Competitive\n- Ice Beam\n- Scald\n- Icy Wind\n- Protect"

      const { pokemon } = await parsePokepasteText(paste, true)

      expect(pokemon[0].nature).toBe(MOVESETS["Milotic"].nature)
    })

    it("should keep the EVs declared in the paste when the paste declares no nature", async () => {
      const paste = "Milotic @ Leftovers\nAbility: Competitive\nEVs: 20 HP / 4 SpA\n- Ice Beam\n- Scald\n- Icy Wind\n- Protect"

      const { pokemon } = await parsePokepasteText(paste, true)

      expect(pokemon[0].nature).toBe(MOVESETS["Milotic"].nature)
      expect(pokemon[0].sps).toEqual({ hp: 20, atk: 0, def: 0, spa: 4, spd: 0, spe: 0 })
    })

    it("should fill item, ability and tera type from the default set when the paste omits them", async () => {
      const { pokemon } = await parsePokepasteText("Milotic\n- Ice Beam", true)

      expect(pokemon[0].item).toBe(MOVESETS["Milotic"].items[0])
      expect(pokemon[0].ability.name).toBe(MOVESETS["Milotic"].ability)
      expect(pokemon[0].teraType).toBe(MOVESETS["Milotic"].teraType)
    })

    it("should keep the declared fields of a species whose name uses a different apostrophe than the default set", async () => {
      const paste = "Farfetch'd @ Leek\nAbility: Defiant\nEVs: 4 HP / 32 Atk\nAdamant Nature\n- Brave Bird"

      const { pokemon } = await parsePokepasteText(paste, false)

      expect(pokemon[0].nature).toBe("Adamant")
      expect(pokemon[0].ability.name).toBe("Defiant")
      expect(pokemon[0].item).toBe("Leek")
    })

    it("should fill the defaults of a species whose name uses a different apostrophe than the default set", async () => {
      const paste = "Farfetch'd\n- Brave Bird"

      const { pokemon } = await parsePokepasteText(paste, false)

      expect(pokemon[0].nature).toBe("Jolly")
      expect(pokemon[0].ability.name).toBe("Keen Eye")
      expect(pokemon[0].item).toBe("Leftovers")
    })

    it("should not replace any field of a paste that declares all of them", async () => {
      const paste = "Milotic @ Sitrus Berry\nAbility: Marvel Scale\nTera Type: Grass\nEVs: 4 HP / 32 Spe\nTimid Nature\n- Ice Beam"

      const { pokemon } = await parsePokepasteText(paste, true)

      expect(pokemon[0].nature).toBe("Timid")
      expect(pokemon[0].item).toBe("Sitrus Berry")
      expect(pokemon[0].ability.name).toBe("Marvel Scale")
      expect(pokemon[0].teraType).toBe("Grass")
      expect(pokemon[0].sps).toEqual({ hp: 4, atk: 0, def: 0, spa: 0, spd: 0, spe: 32 })
    })
  })

  describe("mega form abilities", () => {
    it("should force the mega ability and keep the declared one as the base form ability", async () => {
      const paste = "Salamence-Mega @ Salamencite\nAbility: Moxie\nLevel: 50\nEVs: 32 SpA / 32 Spe\nModest Nature\n- Air Slash"

      const { pokemon } = await parsePokepasteText(paste, true)

      expect(pokemon[0].name).toBe("Salamence-Mega")
      expect(pokemon[0].ability.name).toBe("Aerilate")
      expect(pokemon[0].baseFormAbility).toBe("Moxie")
    })

    it("should keep no base form ability when the paste already declares the mega ability", async () => {
      const paste = "Salamence-Mega @ Salamencite\nAbility: Aerilate\nLevel: 50\nEVs: 32 SpA / 32 Spe\nModest Nature\n- Air Slash"

      const { pokemon } = await parsePokepasteText(paste, true)

      expect(pokemon[0].ability.name).toBe("Aerilate")
      expect(pokemon[0].baseFormAbility).toBeUndefined()
    })

    it("should keep no base form ability when a mega paste declares no ability", async () => {
      const paste = "Salamence-Mega @ Salamencite\nLevel: 50\nEVs: 32 SpA / 32 Spe\nModest Nature\n- Air Slash"

      const { pokemon } = await parsePokepasteText(paste, true)

      expect(pokemon[0].ability.name).toBe("Aerilate")
      expect(pokemon[0].baseFormAbility).toBeUndefined()
    })

    it("should keep no base form ability for a pokemon that is not a mega", async () => {
      const paste = "Milotic @ Sitrus Berry\nAbility: Marvel Scale\nEVs: 4 HP / 32 Spe\nTimid Nature\n- Ice Beam"

      const { pokemon } = await parsePokepasteText(paste, true)

      expect(pokemon[0].ability.name).toBe("Marvel Scale")
      expect(pokemon[0].baseFormAbility).toBeUndefined()
    })
  })
})
