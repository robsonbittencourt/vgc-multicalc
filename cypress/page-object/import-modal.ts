export class ImportModal {
  import(pokemonData: string, useEvs = true) {
    cy.get('[data-cy="import-paste-textarea"]').invoke("val", pokemonData).trigger("input")

    if (useEvs) {
      this.useEvMode()
    }

    cy.get('[data-cy="confirm-import"]').click({ force: true })
    cy.get('[data-cy="import-paste-textarea"]').should("not.exist")
    cy.get(".mat-mdc-snack-bar-label").should("exist")
    cy.window().then(win => new Cypress.Promise<void>(resolve => win.requestAnimationFrame(() => resolve())))
  }

  useEvMode(): ImportModal {
    cy.get('[data-cy="import-points-mode-ev"]').click({ force: true })
    cy.get('[data-cy="import-points-mode-ev"]').should("have.attr", "aria-pressed", "true")

    return this
  }

  typePaste(pokemonData: string): ImportModal {
    cy.get('[data-cy="import-paste-textarea"]').type(pokemonData, { force: true, delay: 0 })
    return this
  }

  useSpMode(): ImportModal {
    cy.get('[data-cy="import-points-mode-sp"]').click({ force: true })
    cy.get('[data-cy="import-points-mode-sp"]').should("have.attr", "aria-pressed", "true")

    return this
  }

  confirm(): ImportModal {
    cy.get('[data-cy="confirm-import"]').click({ force: true })
    return this
  }

  errorIs(message: string): ImportModal {
    cy.get('[data-cy="import-error"]').should("have.text", message)
    return this
  }

  isOpen(): ImportModal {
    cy.get('[data-cy="import-paste-textarea"]').should("exist")
    return this
  }

  isClosed(): ImportModal {
    cy.get('[data-cy="import-paste-textarea"]').should("not.exist")
    return this
  }

  confirmIsDisabled(): ImportModal {
    cy.get('[data-cy="confirm-import"]').should("be.disabled")
    return this
  }

  confirmIsEnabled(): ImportModal {
    cy.get('[data-cy="confirm-import"]').should("not.be.disabled")
    return this
  }

  chooseImages(...paths: string[]): ImportModal {
    cy.get('[data-cy="import-image-input"]').selectFile(paths, { force: true })
    return this
  }

  postHasImages(user: string, id: string, images: string[]): ImportModal {
    cy.intercept("GET", `/api/tweets/${user}/${id}`, { statusCode: 200, body: { images } }).as("postImages")
    return this
  }

  pasteImageOnWindow(path: string): ImportModal {
    cy.readFile(path, null).then((content: Uint8Array) => {
      cy.document().then(({ defaultView, activeElement, body }) => {
        const { DataTransfer, File, ClipboardEvent } = defaultView as Window & typeof globalThis
        const clipboardData = new DataTransfer()
        clipboardData.items.add(new File([new Uint8Array(content)], "team.webp", { type: "image/webp" }))
        ;(activeElement ?? body).dispatchEvent(new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }))
      })
    })

    return this
  }

  imageErrorIs(message: string): ImportModal {
    cy.get('[data-cy="import-image-error"]', { timeout: 60000 }).should("contain.text", message)
    return this
  }

  readPostLink(link: string): ImportModal {
    cy.get('[data-cy="import-replica-field"]').type(`${link}{enter}`, { force: true, delay: 0 })
    return this
  }

  pasteIs(paste: string): ImportModal {
    cy.get('[data-cy="import-paste-textarea"]', { timeout: 60000 }).should("have.value", paste)
    return this
  }

  imagePreviewsAre(count: number): ImportModal {
    cy.get('[data-cy="import-image-preview"]').should("have.length", count)
    return this
  }

  cancel(): ImportModal {
    cy.get('[data-cy="import-cancel"], [data-cy="import-close"]').click({ force: true })
    return this
  }
}
