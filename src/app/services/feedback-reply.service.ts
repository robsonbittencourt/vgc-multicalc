import { isPlatformBrowser } from "@angular/common"
import { inject, Injectable, PLATFORM_ID, signal } from "@angular/core"
import { activeFeedbackTickets, FEEDBACK_STATUS_API, FeedbackReply, FeedbackTicket, isFeedbackTicketDue, parseFeedbackReply, readFeedbackTickets } from "@app/services/feedback-ticket"

const TICKETS_KEY = "feedbackTickets"

type CheckedTicket = {
  ticket: FeedbackTicket
  reply?: FeedbackReply
}

@Injectable({ providedIn: "root" })
export class FeedbackReplyService {
  private platformId = inject(PLATFORM_ID)

  readonly replies = signal<FeedbackReply[]>([])

  remember(ticket: FeedbackTicket) {
    if (!isPlatformBrowser(this.platformId)) return

    this.save([...activeFeedbackTickets(this.load(), ticket.sentAt), ticket])
  }

  async check(now = Date.now()) {
    if (!isPlatformBrowser(this.platformId)) return

    const checked = await Promise.all(activeFeedbackTickets(this.load(), now).map(ticket => this.checkTicket(ticket, now)))
    const updated = new Map(checked.map(result => [result.ticket.id, result.ticket]))

    this.save(activeFeedbackTickets(this.load(), now).map(ticket => updated.get(ticket.id) ?? ticket))
    this.replies.set(checked.flatMap(result => (result.reply ? [result.reply] : [])))
  }

  private async checkTicket(ticket: FeedbackTicket, now: number): Promise<CheckedTicket> {
    if (!isFeedbackTicketDue(ticket, now)) return { ticket }

    const reply = await this.fetchReply(ticket.id)

    if (!reply) return { ticket: { ...ticket, checkedAt: now } }

    return { ticket, reply: { ticket, ...reply } }
  }

  private async fetchReply(id: string) {
    try {
      const response = await fetch(`${FEEDBACK_STATUS_API}/${encodeURIComponent(id)}.json`, { cache: "no-cache" })

      return response.ok ? parseFeedbackReply(await response.json()) : null
    } catch {
      return null
    }
  }

  hide() {
    this.replies.set([])
  }

  dismiss() {
    const answered = new Set(this.replies().map(reply => reply.ticket.id))

    this.save(this.load().filter(ticket => !answered.has(ticket.id)))
    this.replies.set([])
  }

  private load(): FeedbackTicket[] {
    try {
      return readFeedbackTickets(localStorage.getItem(TICKETS_KEY))
    } catch {
      return []
    }
  }

  private save(tickets: FeedbackTicket[]) {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets))
    } catch {
      return
    }
  }
}
