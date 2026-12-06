import { activeFeedbackTickets, FeedbackTicket, isFeedbackTicketDue, newFeedbackTicket, parseFeedbackReply, readFeedbackTickets } from "@app/services/feedback-ticket"

const NOW = Date.parse("2026-12-05T18:20:00.000Z")
const HOUR = 3600000
const DAY = 24 * HOUR

function ticket(overrides: Partial<FeedbackTicket> = {}): FeedbackTicket {
  return { id: "3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19", sentAt: NOW, excerpt: "Tailwind is not doubling speed", checkedAt: NOW, ...overrides }
}

describe("newFeedbackTicket", () => {
  it("should keep a short message as the excerpt and count the check from the sending time", () => {
    expect(newFeedbackTicket("3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19", "  Tailwind is not\n\ndoubling   speed ", NOW)).toEqual(ticket())
  })

  it("should keep a message of exactly 80 characters whole", () => {
    const message = "a".repeat(80)

    expect(newFeedbackTicket("id", message, NOW).excerpt).toBe(message)
  })

  it("should cut a longer message at 80 characters with an ellipsis", () => {
    const message = "The Intimidate drop is not applied to Charizard when Incineroar switches in during the second turn"

    expect(newFeedbackTicket("id", message, NOW).excerpt).toBe("The Intimidate drop is not applied to Charizard when Incineroar switches in dur…")
  })

  it("should not leave a space before the ellipsis", () => {
    const message = `${"a".repeat(78)} bbbb`

    expect(newFeedbackTicket("id", message, NOW).excerpt).toBe(`${"a".repeat(78)}…`)
  })
})

describe("readFeedbackTickets", () => {
  it("should read the saved tickets", () => {
    expect(readFeedbackTickets(JSON.stringify([ticket()]))).toEqual([ticket()])
  })

  it("should start empty when nothing was saved", () => {
    expect(readFeedbackTickets(null)).toEqual([])
  })

  it("should start empty when the saved value is not JSON or not a list", () => {
    expect(readFeedbackTickets("{broken")).toEqual([])
    expect(readFeedbackTickets(JSON.stringify({ id: "x" }))).toEqual([])
  })

  it("should drop entries that are not tickets", () => {
    expect(readFeedbackTickets(JSON.stringify([null, { id: "x", sentAt: "today" }, ticket()]))).toEqual([ticket()])
  })
})

describe("activeFeedbackTickets", () => {
  it("should keep a ticket until 180 days after sending", () => {
    const kept = ticket({ sentAt: NOW - 180 * DAY + 1 })
    const expired = ticket({ id: "expired", sentAt: NOW - 180 * DAY })

    expect(activeFeedbackTickets([kept, expired], NOW)).toEqual([kept])
  })
})

describe("isFeedbackTicketDue", () => {
  it("should check again once 8 hours have passed", () => {
    expect(isFeedbackTicketDue(ticket({ checkedAt: NOW - 8 * HOUR }), NOW)).toBe(true)
    expect(isFeedbackTicketDue(ticket({ checkedAt: NOW - 8 * HOUR + 1 }), NOW)).toBe(false)
  })
})

describe("parseFeedbackReply", () => {
  it("should read an implemented reply and trim its message", () => {
    expect(parseFeedbackReply({ status: "implemented", message: "  Tailwind now doubles Speed in version 2.8.  " })).toEqual({ status: "implemented", message: "Tailwind now doubles Speed in version 2.8." })
  })

  it("should read an answered reply", () => {
    expect(parseFeedbackReply({ status: "answered", message: "This is not a bug." })).toEqual({ status: "answered", message: "This is not a bug." })
  })

  it("should point the image to the replies folder", () => {
    expect(parseFeedbackReply({ status: "implemented", message: "Done.", image: "3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19.png" })).toEqual({
      status: "implemented",
      message: "Done.",
      image: "/api/feedback/status/3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19.png"
    })
  })

  it("should keep the reply without an image that is not a file name of the replies folder", () => {
    expect(parseFeedbackReply({ status: "answered", message: "Not a bug.", image: "https://example.com/tracker.gif" })).toEqual({ status: "answered", message: "Not a bug." })
    expect(parseFeedbackReply({ status: "answered", message: "Not a bug.", image: "../../pastes/abc.png" })).toEqual({ status: "answered", message: "Not a bug." })
    expect(parseFeedbackReply({ status: "answered", message: "Not a bug.", image: 7 })).toEqual({ status: "answered", message: "Not a bug." })
  })

  it("should refuse a value that is not an object", () => {
    expect(parseFeedbackReply(null)).toBeNull()
    expect(parseFeedbackReply("implemented")).toBeNull()
  })

  it("should refuse an unknown status", () => {
    expect(parseFeedbackReply({ status: "rejected", message: "No" })).toBeNull()
  })

  it("should refuse a missing or blank message", () => {
    expect(parseFeedbackReply({ status: "answered", message: 42 })).toBeNull()
    expect(parseFeedbackReply({ status: "answered", message: "   " })).toBeNull()
  })
})
