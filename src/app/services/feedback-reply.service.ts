import { isPlatformBrowser } from "@angular/common"
import { inject, Injectable, PLATFORM_ID, signal } from "@angular/core"
import { activeFeedbackTickets, FEEDBACK_STATUS_API, FeedbackReply, FeedbackTicket, isFeedbackTicketDue, parseFeedbackReply, readFeedbackTickets } from "@app/services/feedback-ticket"

const TICKETS_KEY = "feedbackTickets"
const FORCED_CHECK_KEY = "feedbackRepliesForced"
const FORCED_CHECK_VERSION = "1"
const REPLY_TIMEOUT_MS = 3000

type CheckedTicket = {
  ticket: FeedbackTicket
  reply?: FeedbackReply
}

@Injectable({ providedIn: "root" })
export class FeedbackReplyService {
  private platformId = inject(PLATFORM_ID)

  readonly replies = signal<FeedbackReply[]>([])
  readonly checked = signal(false)

  remember(ticket: FeedbackTicket) {
    if (!isPlatformBrowser(this.platformId)) return

    this.save([...activeFeedbackTickets(this.load(), ticket.sentAt), ticket])
  }

  async check(now = Date.now()) {
    if (!isPlatformBrowser(this.platformId)) {
      this.checked.set(true)
      return
    }

    const forced = this.read(FORCED_CHECK_KEY) !== FORCED_CHECK_VERSION
    const checked = await Promise.all(activeFeedbackTickets(this.load(), now).map(ticket => this.checkTicket(ticket, now, forced)))
    const updated = new Map(checked.map(result => [result.ticket.id, result.ticket]))

    this.save(activeFeedbackTickets(this.load(), now).map(ticket => updated.get(ticket.id) ?? ticket))
    this.write(FORCED_CHECK_KEY, FORCED_CHECK_VERSION)
    this.replies.set(checked.flatMap(result => (result.reply ? [result.reply] : [])))
    this.checked.set(true)
  }

  private async checkTicket(ticket: FeedbackTicket, now: number, forced: boolean): Promise<CheckedTicket> {
    if (!forced && !isFeedbackTicketDue(ticket, now)) return { ticket }

    const reply = await this.fetchReply(ticket.id)

    if (!reply) return { ticket: { ...ticket, checkedAt: now } }

    return { ticket, reply: { ticket, ...reply } }
  }

  private async fetchReply(id: string) {
    try {
      const response = await fetch(`${FEEDBACK_STATUS_API}/${encodeURIComponent(id)}.json`, { cache: "no-cache", signal: AbortSignal.timeout(REPLY_TIMEOUT_MS) })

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
    return readFeedbackTickets(this.read(TICKETS_KEY))
  }

  private save(tickets: FeedbackTicket[]) {
    this.write(TICKETS_KEY, JSON.stringify(tickets))
  }

  private read(key: string): string | null {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  }

  private write(key: string, value: string) {
    try {
      localStorage.setItem(key, value)
    } catch {
      return
    }
  }
}
