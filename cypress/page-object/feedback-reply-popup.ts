import { NATIONAL_DEX_MODE, visitWithLocalStorage } from "@cy-support/setup"

const HOUR = 3600000
const DAY = 24 * HOUR
const TICKETS_KEY = "feedbackTickets"

export type StoredFeedbackTicket = {
  id: string
  sentAt: number
  excerpt: string
  checkedAt: number
}

export function feedbackTicket(id: string, excerpt: string, { sentDaysAgo = 1, checkedHoursAgo = 9 } = {}): StoredFeedbackTicket {
  const now = Date.now()

  return { id, sentAt: now - sentDaysAgo * DAY, excerpt, checkedAt: now - checkedHoursAgo * HOUR }
}

export type ReplyBlock = { text: string } | { image: string }

export class FeedbackReplyPopup {
  replyWith(ticket: string, reply: { status: string; blocks: ReplyBlock[]; feedback?: string }, delayMs = 0): FeedbackReplyPopup {
    cy.intercept("GET", `/api/feedback/status/${ticket}.json`, { statusCode: 200, body: reply, delay: delayMs }).as(`status-${ticket}`)
    return this
  }

  noReplyFor(ticket: string): FeedbackReplyPopup {
    cy.intercept("GET", `/api/feedback/status/${ticket}.json`, { statusCode: 404, body: "Not Found" }).as(`status-${ticket}`)
    return this
  }

  visitWithTickets(...tickets: StoredFeedbackTicket[]): FeedbackReplyPopup {
    visitWithLocalStorage({ [TICKETS_KEY]: JSON.stringify(tickets) })
    return this
  }

  visitWithTicketsAndAnnouncement(...tickets: StoredFeedbackTicket[]): FeedbackReplyPopup {
    return this.visitPathWithTicketsAndAnnouncement("/", ...tickets)
  }

  visitPathWithTicketsAndAnnouncement(path: string, ...tickets: StoredFeedbackTicket[]): FeedbackReplyPopup {
    cy.visit(path, {
      onBeforeLoad(win) {
        win.localStorage.removeItem("announcementBypass")
        win.localStorage.removeItem("announcementDismissed")
        win.localStorage.setItem("featureFlags", JSON.stringify(NATIONAL_DEX_MODE))
        win.localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets))
      }
    })
    return this
  }

  wasAsked(ticket: string): FeedbackReplyPopup {
    cy.wait(`@status-${ticket}`)
    return this
  }

  wasNotAsked(ticket: string): FeedbackReplyPopup {
    cy.get(`@status-${ticket}.all`).should("have.length", 0)
    return this
  }

  isVisible(): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply-popup"]').should("be.visible")
    return this
  }

  isHidden(): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply-popup"]').should("not.exist")
    return this
  }

  titleIs(title: string): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply-title"]').should("have.text", title)
    return this
  }

  replyCountIs(count: number): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply"]').should("have.length", count)
    return this
  }

  replyIs(index: number, expected: { excerpt: string; message: string }): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply"]').eq(index).find('[data-cy="feedback-reply-excerpt"]').should("have.text", `“${expected.excerpt}”`)
    return this.blocksAre(index, [{ text: expected.message }])
  }

  youWroteIs(index: number, text: string): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply"]').eq(index).find('[data-cy="feedback-reply-excerpt"]').should("have.text", `“${text}”`)
    return this
  }

  blocksAre(index: number, expected: ReplyBlock[]): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply"]')
      .eq(index)
      .find('[data-cy="feedback-reply-block"]')
      .should(blocks => {
        const shown = blocks.toArray().map(block => (block.tagName === "IMG" ? { image: block.getAttribute("src") } : { text: block.textContent?.trim() }))

        expect(shown).to.deep.eq(expected)
      })
    return this
  }

  isImplemented(index: number): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply"]').eq(index).find('[data-cy="feedback-reply-status"]').should("have.text", "Implemented")
    return this
  }

  isAnswered(index: number): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply"]').eq(index).find('[data-cy="feedback-reply-status"]').should("not.exist")
    return this
  }

  close(): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply-close"]').click()
    return this
  }

  dismissForever(): FeedbackReplyPopup {
    cy.get('[data-cy="feedback-reply-dismiss-forever"]').click()
    return this
  }

  browserBackTo(path: string): FeedbackReplyPopup {
    cy.window().then(win => {
      win.history.pushState({}, "", path)
      win.dispatchEvent(new win.PopStateEvent("popstate", { state: {} }))
    })
    cy.location("pathname").should("contain", path)
    return this
  }

  reopenSite(): FeedbackReplyPopup {
    cy.reload()
    return this
  }

  storedTicketsAre(ids: string[]): FeedbackReplyPopup {
    cy.window().should(win => {
      const tickets: StoredFeedbackTicket[] = JSON.parse(win.localStorage.getItem(TICKETS_KEY) ?? "[]")

      expect(tickets.map(ticket => ticket.id)).to.deep.eq(ids)
    })
    return this
  }

  ticketWasCheckedNow(id: string): FeedbackReplyPopup {
    cy.window().should(win => {
      const tickets: StoredFeedbackTicket[] = JSON.parse(win.localStorage.getItem(TICKETS_KEY) ?? "[]")
      const ticket = tickets.find(current => current.id === id)

      expect(ticket?.checkedAt).to.be.greaterThan(Date.now() - HOUR)
    })
    return this
  }
}
