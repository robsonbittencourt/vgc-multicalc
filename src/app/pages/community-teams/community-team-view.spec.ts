import { CommunityTeamSummary } from "@data/community-teams/community-team-data"
import { eventFilterOptions, pasteCalcPokemon, teamSpecies, toCommunityTeamView } from "@pages/community-teams/community-team-view"
import { Pokemon, Status } from "@multicalc/model"
import { SharedTeam } from "@store/paste/shared-team"
import { spreadText } from "@shared/paste-card/paste-card"
import { ENGLISH, registerUiTexts } from "@app/i18n/ui-text"
import { UI_TEXTS as UI_ES } from "@app/i18n/es/ui"

const TEAM: CommunityTeamSummary = {
  id: "Y0wdctlMvy",
  description: "Takuma Yamazaki's Worlds 2026 Champion Team",
  player: "Takuma Yamazaki",
  handle: "natsumewato",
  regulation: "M-B",
  event: "Worlds 2026 San Francisco",
  placement: "Champion",
  date: "2026-08-31T00:00:00.000Z",
  replicaCode: "A4RBRNN9YE",
  pasteId: "Y0wdctlMvy",
  hasSps: true,
  members: [{ name: "Incineroar", item: "Sitrus Berry" }],
  origin: "vgcpastes"
}

function paste(...sets: string[]): SharedTeam {
  return { kind: "team", version: 1, useSpsMode: true, showdown: sets.join("\n\n") }
}

const INCINEROAR = "Incineroar @ Sitrus Berry\nAbility: Blaze\nLevel: 50\nEVs: 32 HP / 2 Atk / 16 Def / 16 SpD\nCareful Nature\n- Fake Out\n- Knock Off\n- Parting Shot\n- Protect"
const DRAGONITE = "Dragonite @ Dragoninite\nAbility: Multiscale\nModest Nature\n- Dragon Pulse"

describe("toCommunityTeamView", () => {
  it("should keep the team summary without its members", async () => {
    const view = await toCommunityTeamView(TEAM, paste(INCINEROAR))

    expect(view.id).toBe("Y0wdctlMvy")
    expect(view.player).toBe("Takuma Yamazaki")
    expect(view.placement).toBe("Champion")
    expect(view.origin).toBe("vgcpastes")
    expect("members" in view).toBe(false)
  })

  it("should build each card from the paste", async () => {
    const { cards } = await toCommunityTeamView(TEAM, paste(INCINEROAR, DRAGONITE))

    expect(cards.map(card => card.name)).toEqual(["Incineroar", "Dragonite"])
    expect(cards[0].item).toBe("Sitrus Berry")
    expect(cards[0].ability).toBe("Blaze")
    expect(cards[0].nature).toBe("Careful")
    expect(cards[0].moves.map(move => move.name)).toEqual(["Fake Out", "Knock Off", "Parting Shot", "Protect"])
    expect(spreadText(cards[0].spread, ENGLISH)).toBe("32\u00a0HP\u00a0/ 2\u00a0Atk\u00a0/ 16\u00a0Def\u00a0/ 16\u00a0SpD")
    expect(cards[1].ability).toBe("Multiscale")
    expect(cards[1].mega!.name).toBe("Dragonite-Mega")
  })

  it("should show only what the paste declares", async () => {
    const [card] = (await toCommunityTeamView(TEAM, paste("Garchomp"))).cards

    expect(card.name).toBe("Garchomp")
    expect(card.item).toBe("(none)")
    expect(card.itemSprite).toBe("question")
    expect(card.ability).toBeUndefined()
    expect(card.nature).toBeUndefined()
    expect(card.natureBoost).toBeUndefined()
    expect(card.natureDrop).toBeUndefined()
    expect(spreadText(card.spread, ENGLISH)).toBe("")
    expect(card.moves).toEqual([])
  })

  it("should show a team without cards when its paste is gone or cannot be read", async () => {
    const gone = await toCommunityTeamView(TEAM, null)
    const unreadable = await toCommunityTeamView(TEAM, paste("Fakemon @ Leftovers\n- Tackle"))

    expect(gone.cards).toEqual([])
    expect(gone.description).toBe("Takuma Yamazaki's Worlds 2026 Champion Team")
    expect(unreadable.cards).toEqual([])
  })
})

describe("pasteCalcPokemon", () => {
  it("should build the Pokémon of the team with the sets of the paste", async () => {
    const [pokemon] = await pasteCalcPokemon(paste(INCINEROAR))

    expect(pokemon.name).toBe("Incineroar")
    expect(pokemon.item).toBe("Sitrus Berry")
    expect(pokemon.ability.name).toBe("Blaze")
    expect(pokemon.nature).toBe("Careful")
    expect(pokemon.sps).toEqual({ hp: 32, atk: 2, def: 16, spa: 0, spd: 16, spe: 0 })
    expect(pokemon.moveSet.moves.map(move => move.name)).toEqual(["Fake Out", "Knock Off", "Parting Shot", "Protect"])
  })

  it("should import a Mega Evolution as its base form holding the Mega Stone", async () => {
    const [pokemon] = await pasteCalcPokemon(paste("Charizard-Mega-Y @ Charizardite Y\nAbility: Solar Power\nModest Nature\n- Heat Wave"))

    expect(pokemon.name).toBe("Charizard")
    expect(pokemon.item).toBe("Charizardite Y")
    expect(pokemon.ability.name).toBe("Solar Power")
  })

  it("should build the Pokémon with the status of the orb it holds", async () => {
    const [pokemon] = await pasteCalcPokemon(paste("Zangoose @ Toxic Orb\nAbility: Toxic Boost\nAdamant Nature\n- Facade"))

    expect(pokemon.status).toBe(Status.BADLY_POISON)
  })

  it("should not give an item to a Pokémon that holds nothing", async () => {
    const [pokemon] = await pasteCalcPokemon(paste("Talonflame\nAbility: Gale Wings\n- Tailwind"))

    expect(pokemon.item).toBe("(none)")
  })
})

describe("teamSpecies", () => {
  it("should keep the species and the item of each Pokémon, leaving out a missing item", () => {
    const pokemon = [new Pokemon("Pelipper", { item: "Damp Rock" }), new Pokemon("Archaludon", { item: "" })]

    expect(teamSpecies(pokemon)).toEqual([{ name: "Pelipper", item: "Damp Rock" }, { name: "Archaludon" }])
  })
})

describe("eventFilterOptions", () => {
  beforeAll(() => registerUiTexts("es", UI_ES))

  it("should translate the option of all events and keep the event names typed by the users", () => {
    const options = eventFilterOptions(["Community", "Sun Cup [online]"], "es")

    expect(options).toEqual([
      { key: "Todos los Eventos", value: "" },
      { key: "Community", value: "Community" },
      { key: "Sun Cup [online]", value: "Sun Cup [online]" }
    ])
  })
})
