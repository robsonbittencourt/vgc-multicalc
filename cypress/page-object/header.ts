export class Header {
  openOneVsOne(): Header {
    return this.openMenuOption("one-vs-one")
  }

  openTeamVsMany(): Header {
    return this.openMenuOption("team-vs-many")
  }

  openManyVsTeam(): Header {
    return this.openMenuOption("many-vs-team")
  }

  openSpeedCalc(): Header {
    return this.openMenuOption("speed-calc")
  }

  openProbabilityCalc(): Header {
    return this.openMenuOption("probability-calc")
  }

  openTypeCalc(): Header {
    return this.openMenuOption("type-calc")
  }

  openTeams(): Header {
    return this.openMenuOption("teams")
  }

  openCreatePaste(): Header {
    this.openMenu()
    cy.get('[data-cy="create-paste"]').click({ force: true })
    cy.url().should("include", "/paste")

    return this
  }

  openTeamList(): Header {
    this.openMenu()
    cy.get('[data-cy="team-list"]').click({ force: true })
    cy.url().should("include", "/team-list")

    return this
  }

  openFeedback(): Header {
    this.openMenu()
    cy.get('[data-cy="feedback"]').click({ force: true })
    cy.url().should("include", "/feedback")

    return this
  }

  private openMenuOption(selector: string): Header {
    cy.get(`[data-cy=${selector}]`).click({ force: true })

    cy.url().should("include", selector)
    cy.get(`[data-cy=${selector}]`).should("have.class", "active-menu-option")

    return this
  }

  onlyActiveMenuOptionIs(selector: string) {
    cy.get(".menu .menu-option").should($options => {
      const active = [...$options].filter(option => option.classList.contains("active-menu-option")).map(option => option.getAttribute("data-cy"))

      expect(active).to.deep.eq([selector])
    })
  }

  urlIs(path: string) {
    cy.url().should("include", path)
  }

  pathIs(path: string): Header {
    cy.location("pathname").should("eq", path)

    return this
  }

  openMenu(): Header {
    cy.get("body").then($body => {
      if ($body.find('[data-cy="header-drawer"]').length === 0) {
        cy.get('[data-cy="header-menu"]').click({ force: true })
      }
    })

    cy.get('[data-cy="header-drawer"]').should("be.visible")

    return this
  }

  closeMenu(): Header {
    cy.get('[data-cy="header-drawer-close"]').click({ force: true })
    cy.get('[data-cy="header-drawer"]').should("not.exist")

    return this
  }

  selectLanguage(language: string): Header {
    this.openMenu()
    cy.get(`[data-cy=language-${language}]`).click({ force: true })
    cy.get(`[data-cy=language-${language}]`).should("have.attr", "aria-pressed", "true")

    return this.closeMenu()
  }

  selectedLanguageIs(language: string) {
    this.openMenu()
    cy.get(`[data-cy=language-${language}]`).should("have.attr", "aria-pressed", "true")
    this.closeMenu()
  }

  selectTheme(themeName: string): Header {
    this.openMenu()
    cy.get(`[data-cy=theme-${themeName.toLowerCase()}]`).click({ force: true })

    return this.closeMenu()
  }

  selectedThemeIs(themeName: string) {
    this.openMenu()
    cy.get(`[data-cy=theme-${themeName.toLowerCase()}]`).should("have.attr", "aria-pressed", "true")
    this.closeMenu()
  }

  selectChampionsMode(): Header {
    this.openMenu()
    cy.get("[data-cy=mode-champions]").click({ force: true })
    cy.get("[data-cy=mode-champions]").should("have.class", "selected")

    return this.closeMenu()
  }

  selectNationalDexMode(): Header {
    this.openMenu()
    cy.get("[data-cy=mode-national-dex]").click({ force: true })
    cy.get("[data-cy=mode-national-dex]").should("have.class", "selected")

    return this.closeMenu()
  }

  selectedModeIs(mode: "champions" | "national-dex") {
    this.openMenu()
    cy.get(`[data-cy=mode-${mode}]`).should("have.class", "selected")
    this.closeMenu()
  }

  selectColor(colorName: string): Header {
    this.openMenu()
    cy.get(`[data-cy=color-${colorName.toLowerCase()}]`).click({ force: true })

    return this.closeMenu()
  }

  colorSchemeIs(scheme: string) {
    cy.get("body").should($body => {
      expect($body[0].style.colorScheme).to.eq(scheme)
    })
  }

  bodyHasColorTheme(color: string) {
    cy.get("body").should("have.class", `${color}-theme`)
  }
}
