import { PLATFORM_ID, provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { FeedbackReplyService } from "@app/services/feedback-reply.service"
import { FeedbackTicket } from "@app/services/feedback-ticket"

const NOW = Date.parse("2026-12-05T18:20:00.000Z")
const HOUR = 3600000
const DAY = 24 * HOUR
const KEY = "feedbackTickets"
const FORCED_KEY = "feedbackRepliesForced"

function ticket(id: string, overrides: Partial<FeedbackTicket> = {}): FeedbackTicket {
  return { id, sentAt: NOW - DAY, excerpt: `Feedback ${id}`, checkedAt: NOW - 9 * HOUR, ...overrides }
}

function saved(): FeedbackTicket[] {
  return JSON.parse(localStorage.getItem(KEY) ?? "[]")
}

function save(...tickets: FeedbackTicket[]) {
  localStorage.setItem(KEY, JSON.stringify(tickets))
}

function reply(body: object): Response {
  return { ok: true, status: 200, json: async () => body } as Response
}

const NOT_FOUND = { ok: false, status: 404 } as Response

function setup(platform = "browser"): FeedbackReplyService {
  TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: platform }, provideZonelessChangeDetection()] })

  return TestBed.inject(FeedbackReplyService)
}

describe("FeedbackReplyService", () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem(FORCED_KEY, "1")
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe("remember", () => {
    it("should add the ticket and drop the ones older than 180 days", () => {
      const service = setup()
      const recent = ticket("recent")
      const expired = ticket("expired", { sentAt: NOW - 181 * DAY })
      const sent = ticket("sent", { sentAt: NOW, checkedAt: NOW })
      save(recent, expired)

      service.remember(sent)

      expect(saved()).toEqual([recent, sent])
    })

    it("should do nothing outside the browser", () => {
      const service = setup("server")

      service.remember(ticket("sent"))

      expect(localStorage.getItem(KEY)).toBeNull()
    })

    it("should ignore a storage that refuses writes", () => {
      const service = setup()
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new DOMException("QuotaExceededError")
      })

      expect(() => service.remember(ticket("sent"))).not.toThrow()
    })
  })

  describe("check", () => {
    it("should ask for the reply of a ticket checked more than 8 hours ago and keep the ticket until it is closed", async () => {
      const service = setup()
      const answered = ticket("3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19")
      save(answered)
      const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(reply({ status: "implemented", blocks: [{ text: " Tailwind now doubles Speed. " }] }))

      await service.check(NOW)

      expect(fetchSpy).toHaveBeenCalledWith("/api/feedback/status/3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19.json", { cache: "no-cache", signal: expect.any(AbortSignal) })
      expect(service.replies()).toEqual([{ ticket: answered, status: "implemented", blocks: [{ kind: "text", text: "Tailwind now doubles Speed." }] }])
      expect(saved()).toEqual([answered])
    })

    it("should mark the check time of a ticket without reply", async () => {
      const service = setup()
      save(ticket("pending"))
      vi.spyOn(globalThis, "fetch").mockResolvedValue(NOT_FOUND)

      await service.check(NOW)

      expect(service.replies()).toEqual([])
      expect(saved()).toEqual([ticket("pending", { checkedAt: NOW })])
    })

    it("should use the current time when none is given", async () => {
      const service = setup()
      save(ticket("pending"))
      vi.spyOn(Date, "now").mockReturnValue(NOW)
      vi.spyOn(globalThis, "fetch").mockResolvedValue(NOT_FOUND)

      await service.check()

      expect(saved()).toEqual([ticket("pending", { checkedAt: NOW })])
    })

    it("should not ask again before 8 hours", async () => {
      const service = setup()
      const recent = ticket("recent", { checkedAt: NOW - 7 * HOUR })
      save(recent)
      const fetchSpy = vi.spyOn(globalThis, "fetch")

      await service.check(NOW)

      expect(fetchSpy).not.toHaveBeenCalled()
      expect(saved()).toEqual([recent])
    })

    it("should ask once for every ticket, even checked less than 8 hours ago, when this version never forced a check", async () => {
      const service = setup()
      localStorage.setItem(FORCED_KEY, "0")
      const answered = ticket("answered", { checkedAt: NOW - 5 * HOUR })
      save(answered, ticket("pending", { checkedAt: NOW - HOUR }))
      const fetchSpy = vi
        .spyOn(globalThis, "fetch")
        .mockResolvedValueOnce(reply({ status: "answered", blocks: [{ text: "Fixed in the last update." }] }))
        .mockResolvedValueOnce(NOT_FOUND)

      await service.check(NOW)

      expect(fetchSpy).toHaveBeenCalledTimes(2)
      expect(service.replies()).toEqual([{ ticket: answered, status: "answered", blocks: [{ kind: "text", text: "Fixed in the last update." }] }])
      expect(saved()).toEqual([answered, ticket("pending", { checkedAt: NOW })])
      expect(localStorage.getItem(FORCED_KEY)).toBe("1")
    })

    it("should record the forced check even without tickets", async () => {
      const service = setup()
      localStorage.removeItem(FORCED_KEY)
      const fetchSpy = vi.spyOn(globalThis, "fetch")

      await service.check(NOW)

      expect(fetchSpy).not.toHaveBeenCalled()
      expect(localStorage.getItem(FORCED_KEY)).toBe("1")
    })

    it("should drop a ticket older than 180 days without asking", async () => {
      const service = setup()
      save(ticket("expired", { sentAt: NOW - 180 * DAY }))
      const fetchSpy = vi.spyOn(globalThis, "fetch")

      await service.check(NOW)

      expect(fetchSpy).not.toHaveBeenCalled()
      expect(saved()).toEqual([])
    })

    it("should treat a network failure or an invalid reply as no reply", async () => {
      const service = setup()
      save(ticket("offline"), ticket("invalid"))
      vi.spyOn(globalThis, "fetch")
        .mockRejectedValueOnce(new TypeError("Failed to fetch"))
        .mockResolvedValueOnce(reply({ status: "rejected", blocks: [{ text: "No" }] }))

      await service.check(NOW)

      expect(service.replies()).toEqual([])
      expect(saved()).toEqual([ticket("offline", { checkedAt: NOW }), ticket("invalid", { checkedAt: NOW })])
    })

    it("should give up on a reply that takes more than 3 seconds", async () => {
      const service = setup()
      const timeout = new AbortController()
      save(ticket("slow"))
      const timeoutSpy = vi.spyOn(AbortSignal, "timeout").mockReturnValue(timeout.signal)
      vi.spyOn(globalThis, "fetch").mockImplementation((_url, init) => new Promise((_resolve, reject) => init?.signal?.addEventListener("abort", () => reject(new DOMException("TimeoutError")))))

      const checking = service.check(NOW)
      timeout.abort()
      await checking

      expect(timeoutSpy).toHaveBeenCalledWith(3000)
      expect(service.replies()).toEqual([])
      expect(saved()).toEqual([ticket("slow", { checkedAt: NOW })])
    })

    it("should be done only after the replies arrive", async () => {
      const service = setup()
      save(ticket("pending"))
      vi.spyOn(globalThis, "fetch").mockResolvedValue(NOT_FOUND)

      const checking = service.check(NOW)

      expect(service.checked()).toBe(false)

      await checking

      expect(service.checked()).toBe(true)
    })

    it("should keep a ticket remembered while the check was running", async () => {
      const service = setup()
      const sent = ticket("sent", { sentAt: NOW, checkedAt: NOW })
      save(ticket("pending"))
      vi.spyOn(globalThis, "fetch").mockImplementation(async () => {
        service.remember(sent)

        return NOT_FOUND
      })

      await service.check(NOW)

      expect(saved()).toEqual([ticket("pending", { checkedAt: NOW }), sent])
    })

    it("should find nothing when the storage cannot be read", async () => {
      const service = setup()
      vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
        throw new DOMException("SecurityError")
      })

      await service.check(NOW)

      expect(service.replies()).toEqual([])
    })

    it("should do nothing outside the browser", async () => {
      const service = setup("server")
      save(ticket("pending"))
      const fetchSpy = vi.spyOn(globalThis, "fetch")

      await service.check(NOW)

      expect(fetchSpy).not.toHaveBeenCalled()
      expect(service.checked()).toBe(true)
    })
  })

  describe("hide", () => {
    it("should hide the replies and keep their tickets for the next visit", async () => {
      const service = setup()
      const answered = ticket("answered")
      save(answered)
      vi.spyOn(globalThis, "fetch").mockResolvedValue(reply({ status: "answered", blocks: [{ text: "This is not a bug." }] }))
      await service.check(NOW)

      service.hide()

      expect(service.replies()).toEqual([])
      expect(saved()).toEqual([answered])
    })
  })

  describe("dismiss", () => {
    it("should forget the answered tickets and keep the pending ones", async () => {
      const service = setup()
      const pending = ticket("pending", { checkedAt: NOW - HOUR })
      save(ticket("answered"), pending)
      vi.spyOn(globalThis, "fetch").mockResolvedValue(reply({ status: "answered", blocks: [{ text: "This is not a bug." }] }))
      await service.check(NOW)

      service.dismiss()

      expect(service.replies()).toEqual([])
      expect(saved()).toEqual([pending])
    })
  })
})
