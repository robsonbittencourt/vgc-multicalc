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
  const IMAGE = "3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19-1.png"

  it("should read an implemented reply and trim each paragraph", () => {
    expect(parseFeedbackReply({ status: "implemented", blocks: [{ text: "  Hi!  " }, { text: " Tailwind now doubles Speed in version 2.8.\n" }] })).toEqual({
      status: "implemented",
      blocks: [
        { kind: "text", text: "Hi!" },
        { kind: "text", text: "Tailwind now doubles Speed in version 2.8." }
      ]
    })
  })

  it("should read the original feedback sent with the reply and trim it, keeping its line breaks", () => {
    const feedback = "  Hello again! I have a suggestion to make.\n\nIt would be better in the Dense view too.\n"

    expect(parseFeedbackReply({ status: "implemented", blocks: [{ text: "Done." }], feedback })).toEqual({
      status: "implemented",
      blocks: [{ kind: "text", text: "Done." }],
      feedback: "Hello again! I have a suggestion to make.\n\nIt would be better in the Dense view too."
    })
  })

  it("should ignore an original feedback that is blank or not a text", () => {
    expect(parseFeedbackReply({ status: "answered", blocks: [{ text: "Not a bug." }], feedback: "   " })).toEqual({ status: "answered", blocks: [{ kind: "text", text: "Not a bug." }] })
    expect(parseFeedbackReply({ status: "answered", blocks: [{ text: "Not a bug." }], feedback: 42 })).toEqual({ status: "answered", blocks: [{ kind: "text", text: "Not a bug." }] })
  })

  it("should read an answered reply", () => {
    expect(parseFeedbackReply({ status: "answered", blocks: [{ text: "This is not a bug." }] })).toEqual({ status: "answered", blocks: [{ kind: "text", text: "This is not a bug." }] })
  })

  it("should keep each image between the paragraphs, pointing to the replies folder", () => {
    expect(parseFeedbackReply({ status: "implemented", blocks: [{ text: "Done." }, { image: IMAGE }, { text: "Thanks!" }] })).toEqual({
      status: "implemented",
      blocks: [
        { kind: "text", text: "Done." },
        { kind: "image", src: `/api/feedback/status/${IMAGE}` },
        { kind: "text", text: "Thanks!" }
      ]
    })
  })

  it("should keep only the first 3 images", () => {
    const blocks = [{ image: "a-1.png" }, { text: "Done." }, { image: "a-2.jpg" }, { image: "a-3.webp" }, { image: "a-4.png" }, { text: "Thanks!" }]

    expect(parseFeedbackReply({ status: "implemented", blocks })).toEqual({
      status: "implemented",
      blocks: [
        { kind: "image", src: "/api/feedback/status/a-1.png" },
        { kind: "text", text: "Done." },
        { kind: "image", src: "/api/feedback/status/a-2.jpg" },
        { kind: "image", src: "/api/feedback/status/a-3.webp" },
        { kind: "text", text: "Thanks!" }
      ]
    })
  })

  it("should drop an image that is not a file name of the replies folder", () => {
    const blocks = [{ text: "Not a bug." }, { image: "https://example.com/tracker.gif" }, { image: "../../pastes/abc.png" }, { image: 7 }]

    expect(parseFeedbackReply({ status: "answered", blocks })).toEqual({ status: "answered", blocks: [{ kind: "text", text: "Not a bug." }] })
  })

  it("should drop blank paragraphs and blocks that are neither text nor image", () => {
    const blocks = [null, 7, "loose text", { text: "   " }, { text: 42 }, { video: "a.mp4" }, { text: "Not a bug." }]

    expect(parseFeedbackReply({ status: "answered", blocks })).toEqual({ status: "answered", blocks: [{ kind: "text", text: "Not a bug." }] })
  })

  it("should refuse a value that is not an object", () => {
    expect(parseFeedbackReply(null)).toBeNull()
    expect(parseFeedbackReply("implemented")).toBeNull()
  })

  it("should refuse an unknown status", () => {
    expect(parseFeedbackReply({ status: "rejected", blocks: [{ text: "No" }] })).toBeNull()
  })

  it("should refuse a reply without blocks", () => {
    expect(parseFeedbackReply({ status: "answered", message: "This is not a bug." })).toBeNull()
    expect(parseFeedbackReply({ status: "answered", blocks: { text: "This is not a bug." } })).toBeNull()
  })

  it("should refuse a reply without any paragraph", () => {
    expect(parseFeedbackReply({ status: "answered", blocks: [] })).toBeNull()
    expect(parseFeedbackReply({ status: "implemented", blocks: [{ image: IMAGE }, { text: "  " }] })).toBeNull()
  })
})
