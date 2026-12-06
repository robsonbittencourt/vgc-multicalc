import { provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { FeedbackRejectedError, FeedbackRequest, FeedbackService, feedbackErrorMessage } from "@app/services/feedback.service"

describe("FeedbackService", () => {
  let service: FeedbackService

  const feedback: FeedbackRequest = { message: "Tailwind is not doubling speed", contact: "@rain_player", images: ["/9j/4AAQ"] }
  const ticket = "3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19"
  const now = Date.parse("2026-12-05T18:20:00.000Z")

  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(crypto, "randomUUID").mockReturnValue(ticket)
    vi.spyOn(Date, "now").mockReturnValue(now)
    TestBed.configureTestingModule({ providers: [FeedbackService, provideZonelessChangeDetection()] })

    service = TestBed.inject(FeedbackService)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("should post the feedback and its ticket with the SHA-256 of the body and a stamp", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue({ ok: true, status: 201 } as Response)
    const body = JSON.stringify({ ...feedback, ticket })
    const expectedHash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body))), b => b.toString(16).padStart(2, "0")).join("")

    await service.send(feedback)

    expect(fetchSpy).toHaveBeenCalledWith("/api/feedback", {
      method: "POST",
      headers: { "content-type": "application/json", "x-amz-content-sha256": expectedHash, "x-paste-stamp": expect.stringMatching(/^\d+\.\d+$/) },
      body
    })
  })

  it("should remember the ticket once the feedback is sent", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({ ok: true, status: 201 } as Response)

    await service.send(feedback)

    expect(JSON.parse(localStorage.getItem("feedbackTickets")!)).toEqual([{ id: ticket, sentAt: now, excerpt: "Tailwind is not doubling speed", checkedAt: now }])
  })

  it("should reject with the status and the reason of the server", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({ ok: false, status: 429, json: async () => ({ error: "Daily limit reached" }) } as Response)

    const error = await service.send(feedback).catch(rejection => rejection)

    expect(error).toBeInstanceOf(FeedbackRejectedError)
    expect(error.status).toBe(429)
    expect(error.reason).toBe(": Daily limit reached")
    expect(error.message).toBe("Feedback not sent (429: Daily limit reached)")
    expect(localStorage.getItem("feedbackTickets")).toBeNull()
  })
})

describe("feedbackErrorMessage", () => {
  it("should tell when the day is full", () => {
    expect(feedbackErrorMessage(new FeedbackRejectedError(429, ": Daily limit reached"))).toBe("Feedback is closed for today. Try again tomorrow.")
  })

  it("should tell when the sender is over its own limit", () => {
    expect(feedbackErrorMessage(new FeedbackRejectedError(429, ": Too many requests"))).toBe("Too many feedbacks from you. Try again in an hour.")
  })

  it("should tell when the request is too large", () => {
    expect(feedbackErrorMessage(new FeedbackRejectedError(413, ": Body too large"))).toBe("The images are too large. Remove one and try again.")
  })

  it("should ask to try later for any other rejection", () => {
    expect(feedbackErrorMessage(new FeedbackRejectedError(502, ""))).toBe("Feedback not sent. Try again later.")
  })

  it("should ask to check the connection when the request did not reach the server", () => {
    expect(feedbackErrorMessage(new TypeError("Failed to fetch"))).toBe("Feedback not sent. Check your connection and try again.")
  })
})
