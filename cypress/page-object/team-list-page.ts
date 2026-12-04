export class TeamListPage {
  isOpen(): TeamListPage {
    cy.get('[data-cy="team-list-page"]').should("be.visible")
    return this
  }

  fieldIs(label: string, value: string): TeamListPage {
    this.field(label).should("have.value", value)
    return this
  }

  fillField(label: string, value: string): TeamListPage {
    this.field(label).clear()
    this.field(label).type(value)
    return this
  }

  private field(label: string) {
    return cy.get('[data-cy="team-list-page"]').find(`input[aria-label="${label}"]`)
  }

  typeDateOfBirth(digits: string): TeamListPage {
    cy.get('[data-cy="team-list-page"] [data-cy="date-of-birth"]').clear().type(digits)
    return this
  }

  dateOfBirthIs(value: string): TeamListPage {
    cy.get('[data-cy="team-list-page"] [data-cy="date-of-birth"]').should("have.value", value)
    return this
  }

  selectPages(pages: "Staff" | "OTS" | "Both"): TeamListPage {
    cy.get('[data-cy="team-list-pages"]').contains("label", pages).click({ force: true })
    return this
  }

  useEvs(): TeamListPage {
    cy.get('[data-cy="team-list-points-mode-ev"]').click({ force: true })
    cy.get('[data-cy="team-list-points-mode-ev"]').should("have.attr", "aria-pressed", "true")
    return this
  }

  typeText(text: string): TeamListPage {
    cy.get('[data-cy="team-list-text"]').clear().invoke("val", text).trigger("input")
    return this
  }

  generateIsDisabled(): TeamListPage {
    cy.get('[data-cy="team-list-generate"]').should("be.disabled")
    return this
  }

  generate(): TeamListPage {
    cy.get('[data-cy="team-list-generate"]').should("be.enabled").click()
    return this
  }

  errorIs(message: string): TeamListPage {
    cy.get('[data-cy="team-list-error"]').should("have.text", message)
    return this
  }

  pdfWasDownloaded(fileName: string): TeamListPage {
    cy.readFile(`${Cypress.config("downloadsFolder")}/${fileName}`, "binary", { timeout: 15000 }).should(content => {
      expect(content.slice(0, 5)).to.eq("%PDF-")
    })
    return this
  }
}
