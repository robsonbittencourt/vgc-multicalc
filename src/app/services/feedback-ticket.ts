export const FEEDBACK_TICKET_LIFETIME_MS = 15552000000
export const FEEDBACK_TICKET_CHECK_INTERVAL_MS = 28800000
export const FEEDBACK_EXCERPT_LENGTH = 80
export const FEEDBACK_STATUS_API = "/api/feedback/status"

const REPLY_STATUSES: FeedbackReplyStatus[] = ["implemented", "answered"]
const REPLY_IMAGE_PATTERN = /^[\w-]+\.(png|jpg|jpeg|webp)$/
const MAX_REPLY_IMAGES = 3

export type FeedbackReplyStatus = "implemented" | "answered"

export interface FeedbackTicket {
  id: string
  sentAt: number
  excerpt: string
  checkedAt: number
}

export type FeedbackReplyBlock = { kind: "text"; text: string } | { kind: "image"; src: string }

export interface FeedbackReply {
  ticket: FeedbackTicket
  status: FeedbackReplyStatus
  blocks: FeedbackReplyBlock[]
  feedback?: string
}

export function newFeedbackTicket(id: string, message: string, now: number): FeedbackTicket {
  return { id, sentAt: now, excerpt: feedbackExcerpt(message), checkedAt: now }
}

function feedbackExcerpt(message: string): string {
  const text = message.trim().replace(/\s+/g, " ")

  if (text.length <= FEEDBACK_EXCERPT_LENGTH) return text

  return `${text.slice(0, FEEDBACK_EXCERPT_LENGTH - 1).trimEnd()}…`
}

export function readFeedbackTickets(raw: string | null): FeedbackTicket[] {
  try {
    const tickets = JSON.parse(raw ?? "[]")

    return Array.isArray(tickets) ? tickets.filter(isFeedbackTicket) : []
  } catch {
    return []
  }
}

function isFeedbackTicket(value: unknown): value is FeedbackTicket {
  const ticket = value as Partial<FeedbackTicket> | null

  return typeof ticket?.id === "string" && typeof ticket.sentAt === "number" && typeof ticket.excerpt === "string" && typeof ticket.checkedAt === "number"
}

export function activeFeedbackTickets(tickets: FeedbackTicket[], now: number): FeedbackTicket[] {
  return tickets.filter(ticket => now - ticket.sentAt < FEEDBACK_TICKET_LIFETIME_MS)
}

export function isFeedbackTicketDue(ticket: FeedbackTicket, now: number): boolean {
  return now - ticket.checkedAt >= FEEDBACK_TICKET_CHECK_INTERVAL_MS
}

export function parseFeedbackReply(value: unknown): Omit<FeedbackReply, "ticket"> | null {
  if (!value || typeof value !== "object") return null

  const { status, blocks, feedback } = value as Record<string, unknown>

  if (!REPLY_STATUSES.includes(status as FeedbackReplyStatus)) return null
  if (!Array.isArray(blocks)) return null

  const replyBlocks = keepFirstImages(blocks.flatMap(parseReplyBlock))

  if (!replyBlocks.some(block => block.kind === "text")) return null

  const reply = { status: status as FeedbackReplyStatus, blocks: replyBlocks }

  if (typeof feedback !== "string" || !feedback.trim()) return reply

  return { ...reply, feedback: feedback.trim() }
}

function parseReplyBlock(value: unknown): FeedbackReplyBlock[] {
  const { text, image } = (value ?? {}) as Record<string, unknown>

  if (typeof text === "string" && text.trim()) return [{ kind: "text", text: text.trim() }]
  if (typeof image === "string" && REPLY_IMAGE_PATTERN.test(image)) return [{ kind: "image", src: `${FEEDBACK_STATUS_API}/${image}` }]

  return []
}

function keepFirstImages(blocks: FeedbackReplyBlock[]): FeedbackReplyBlock[] {
  let images = 0

  return blocks.filter(block => block.kind === "text" || ++images <= MAX_REPLY_IMAGES)
}
