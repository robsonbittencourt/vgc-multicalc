import { checkTeamListSize, InvalidTeamListError, teamListErrorMessage } from "@pages/team-list/team-list-error"
import { registerUiTexts, translateTo } from "@app/i18n/ui-text"
import { UI_TEXTS as UI_ES } from "@app/i18n/es/ui"
import { UI_TEXTS as UI_FR } from "@app/i18n/fr/ui"
import { InvalidNamesError } from "@store/user-data/import-name-validation"
import { PasteNotFoundError, ProtectedPasteError } from "@store/user-data/poke-paste-parser.service"
import { InvalidSpsError, UnknownPokemonError } from "@store/user-data/pokepaste-import"

describe("team-list-error", () => {
  describe("checkTeamListSize", () => {
    it("should reject a team without Pokémon", () => {
      expect(() => checkTeamListSize(0)).toThrow(new InvalidTeamListError("Add at least one Pokémon in the Showdown format."))
    })

    it("should reject a team with more than six Pokémon", () => {
      expect(() => checkTeamListSize(7)).toThrow(new InvalidTeamListError("A team list has at most {count} Pokémon.", { count: 6 }))
    })

    it("should accept a team with six Pokémon", () => {
      expect(() => checkTeamListSize(6)).not.toThrow()
    })
  })

  describe("teamListErrorMessage", () => {
    it("should show the message of an invalid team list", () => {
      const error = new InvalidTeamListError("A team list has at most 6 Pokémon.")

      const message = teamListErrorMessage(error, true)

      expect(message).toBe("A team list has at most 6 Pokémon.")
    })

    it("should name SPs when the spreads are invalid in SP mode", () => {
      const message = teamListErrorMessage(new InvalidSpsError(), true)

      expect(message).toBe("Invalid SPs. Check the spreads and the SP/EV option.")
    })

    it("should name EVs when the spreads are invalid in EV mode", () => {
      const message = teamListErrorMessage(new InvalidSpsError(), false)

      expect(message).toBe("Invalid EVs. Check the spreads and the SP/EV option.")
    })

    it("should list the unknown Pokémon", () => {
      const message = teamListErrorMessage(new UnknownPokemonError(["Pikachuu", "Incineror"]), true)

      expect(message).toBe("Unknown Pokémon: Pikachuu, Incineror. Check the names.")
    })

    it("should list the invalid names", () => {
      const error = new InvalidNamesError([{ pokemon: "Incineroar", field: "item", value: "SitrusBerry" }])

      const message = teamListErrorMessage(error, true)

      expect(message).toBe(`${error.message}. Check the names.`)
    })

    it("should ask for the Showdown text when the paste has a password", () => {
      const message = teamListErrorMessage(new ProtectedPasteError(), true)

      expect(message).toBe("This paste has a password. Paste the Showdown text instead.")
    })

    it("should say when the paste does not exist", () => {
      const message = teamListErrorMessage(new PasteNotFoundError(), true)

      expect(message).toBe("Paste not found. Check the link.")
    })

    it("should show a generic message for any other error", () => {
      const message = teamListErrorMessage(new TypeError("Failed to fetch"), true)

      expect(message).toBe("Could not generate the team list. Check the text or the link and try again.")
    })

    it("should name a Pokémon without a name", () => {
      const message = teamListErrorMessage(new UnknownPokemonError(["Pikachuu", " "]), true)

      expect(message).toBe("Unknown Pokémon: Pikachuu, (no name). Check the names.")
    })

    describe("in another language", () => {
      beforeAll(() => registerUiTexts("es", UI_ES))

      const spanish = translateTo("es")

      it("should translate the size limit of the team list", () => {
        const message = teamListErrorMessage(new InvalidTeamListError("A team list has at most {count} Pokémon.", { count: 6 }), true, spanish)

        expect(message).toBe("Una lista de equipo tiene como máximo 6 Pokémon.")
      })

      it("should translate the invalid spreads with the unit of the points", () => {
        const message = teamListErrorMessage(new InvalidSpsError(), false, spanish)

        expect(message).toBe("EVs no válidos. Revisa los spreads y la opción SP/EV.")
      })

      it("should write the unit of the points as the language writes it", () => {
        registerUiTexts("fr", UI_FR)

        const message = teamListErrorMessage(new InvalidSpsError(), true, translateTo("fr"))

        expect(message).toBe("SP invalides. Vérifiez les répartitions et l’option SP/EV.")
      })

      it("should translate the unknown Pokémon and a missing name", () => {
        const message = teamListErrorMessage(new UnknownPokemonError(["Pikachuu", ""]), true, spanish)

        expect(message).toBe("Pokémon desconocidos: Pikachuu, (sin nombre). Revisa los nombres.")
      })

      it("should translate the invalid names and their fields", () => {
        const error = new InvalidNamesError([{ pokemon: "Incineroar", field: "move", value: "Fakeout" }])

        const message = teamListErrorMessage(error, true, spanish)

        expect(message).toBe('Nombres desconocidos: Incineroar: movimiento "Fakeout". Revisa los nombres.')
      })

      it("should translate the protected paste", () => {
        const message = teamListErrorMessage(new ProtectedPasteError(), true, spanish)

        expect(message).toBe("Este paste tiene contraseña. Pega el texto de Showdown en su lugar.")
      })
    })
  })
})
