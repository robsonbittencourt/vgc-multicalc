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
    cy.get('[data-cy="feedback-reply-contact"]').should("have.text", `We will get back to you at ${contact}.`)
    return this
  }

  hasNoReplyContact(): FeedbackPage {
    cy.get('[data-cy="feedback-reply-contact"]').should("not.exist")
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
}
