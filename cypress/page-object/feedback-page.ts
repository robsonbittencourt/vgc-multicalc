const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

export class FeedbackPage {
  respondWith(statusCode: number, body: object = { sent: true }): FeedbackPage {
    cy.intercept("POST", "/api/feedback", { statusCode, body }).as("sendFeedback")
    return this
  }

  isOpen(): FeedbackPage {
    cy.get('[data-cy="feedback-page"]').should("be.visible")
    return this
  }

  typeMessage(text: string): FeedbackPage {
    cy.get('[data-cy="feedback-message"]').clear().type(text, { delay: 0 })
    return this
  }

  messageIs(text: string): FeedbackPage {
    cy.get('[data-cy="feedback-message"]').should("have.value", text)
    return this
  }

  messageCounterIs(text: string): FeedbackPage {
    cy.get('[data-cy="feedback-message-counter"]').should("have.text", text)
    return this
  }

  fillContact(value: string): FeedbackPage {
    cy.get('[data-cy="feedback-contact"] input').clear().type(value, { delay: 0 })
    return this
  }

  attachImages(...paths: string[]): FeedbackPage {
    cy.get('[data-cy="feedback-image-input"]').selectFile(paths, { force: true })
    return this
  }

  imageCountIs(count: number): FeedbackPage {
    cy.get('[data-cy="feedback-image"]').should("have.length", count)
    return this
  }

  removeImage(index: number): FeedbackPage {
    cy.get('[data-cy="feedback-remove-image"]').eq(index).click()
    return this
  }

  addImagesIsDisabled(): FeedbackPage {
    cy.get('[data-cy="feedback-add-images"]').should("be.disabled")
    return this
  }

  sendIsDisabled(): FeedbackPage {
    cy.get('[data-cy="feedback-send"]').should("be.disabled")
    return this
  }

  send(): FeedbackPage {
    cy.get('[data-cy="feedback-send"]').should("be.enabled").click()
    return this
  }

  sentFeedbackIs(expected: { message: string; contact: string; images: number }): FeedbackPage {
    cy.wait("@sendFeedback")
      .its("request.body")
      .should(body => {
        const feedback = typeof body === "string" ? JSON.parse(body) : body

        expect(feedback.message).to.eq(expected.message)
        expect(feedback.contact).to.eq(expected.contact)
        expect(feedback.images).to.have.length(expected.images)
        feedback.images.forEach((image: string) => expect(image.startsWith("/9j/")).to.eq(true))
      })
    return this
  }

  isSent(): FeedbackPage {
    cy.get('[data-cy="feedback-sent"]').should("contain.text", "Feedback sent.")
    return this
  }

  replyContactIs(contact: string): FeedbackPage {
    cy.get('[data-cy="feedback-reply-contact"]').should("have.text", `We will get back to you at ${contact} and here on the site.`)
    return this
  }

  hasNoReplyContact(): FeedbackPage {
    cy.get('[data-cy="feedback-reply-contact"]').should("not.exist")
    return this
  }

  repliesOnSite(): FeedbackPage {
    cy.get('[data-cy="feedback-reply-on-site"]').should("have.text", "Any reply will show up here on the site, in this browser.")
    return this
  }

  remembersSentTicket(excerpt: string): FeedbackPage {
    cy.get("@sendFeedback")
      .its("request.body")
      .then(body => {
        const feedback = typeof body === "string" ? JSON.parse(body) : body

        expect(feedback.ticket).to.match(UUID)

        cy.window().should(win => {
          const tickets = JSON.parse(win.localStorage.getItem("feedbackTickets") ?? "[]")

          expect(tickets.map((ticket: { id: string; excerpt: string }) => [ticket.id, ticket.excerpt])).to.deep.eq([[feedback.ticket, excerpt]])
        })
      })
    return this
  }

  remembersNoTicket(): FeedbackPage {
    cy.window().then(win => expect(JSON.parse(win.localStorage.getItem("feedbackTickets") ?? "[]")).to.deep.eq([]))
    return this
  }

  sendAnother(): FeedbackPage {
    cy.get('[data-cy="feedback-send-another"]').click()
    return this
  }

  errorIs(message: string): FeedbackPage {
    cy.get('[data-cy="feedback-error"]').should("have.text", message)
    return this
  }

  showsImplementedFeedback(count: number): FeedbackPage {
    cy.get('[data-cy="feedback-implemented-item"]').should("have.length", count)
    cy.get('[data-cy="feedback-implemented-item"] img').each(image =>
      cy
        .wrap(image)
        .scrollIntoView()
        .should(loaded => expect((loaded[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0))
    )
    cy.get('[data-cy="feedback-implemented-item"] p').each(text => expect(text.text().trim()).not.to.eq(""))
    return this
  }

  enlargeImplementedImage(index: number): FeedbackPage {
    cy.get('[data-cy="feedback-implemented-enlarge"]').eq(index).click()
    return this
  }

  enlargedImageIsTheImplementedImage(index: number): FeedbackPage {
    cy.get('[data-cy="feedback-implemented-item"] img')
      .eq(index)
      .invoke("attr", "src")
      .then(src => cy.get('[data-cy="feedback-enlarged"] img').should("be.visible").and("have.attr", "src", src))
    return this
  }

  closeEnlargedImage(): FeedbackPage {
    cy.get('[data-cy="feedback-enlarged"]').click()
    return this
  }

  hasNoEnlargedImage(): FeedbackPage {
    cy.get('[data-cy="feedback-enlarged"]').should("not.have.attr", "open")
    return this
  }
}
