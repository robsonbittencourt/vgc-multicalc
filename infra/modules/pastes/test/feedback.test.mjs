import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { createHash } from "node:crypto"
import { leadingZeroBits, sha256Hex, STAMP_BITS, stampDay } from "../lambda/core.mjs"
import { buildRawEmail, feedbackCountKey, feedbackObjects, feedbackText, MAX_IMAGES_BYTES, reserveDailySlot, saveFeedback, validateFeedback } from "../lambda/feedback-core.mjs"
import { sendFeedbackHandler } from "../lambda/feedback-handlers.mjs"

const NOW = new Date("2026-12-04T15:42:07.000Z")
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d])
const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46])
const WEBP = Buffer.concat([Buffer.from("RIFF", "latin1"), Buffer.from([0x24, 0x00, 0x00, 0x00]), Buffer.from("WEBPVP8 ", "latin1")])
const GIF = Buffer.from("GIF89a", "latin1")
const TICKET = "3f2b8c1e-7d4a-4f6b-9e21-5a8c0d4b7e19"
const GENERATED_TICKET = "9a1d5e7c-2b4f-4c8a-b6e3-0f7d9c2a5b81"

function body(value) {
  return JSON.stringify(value)
}

function mintStamp(text, date) {
  const day = stampDay(date)
  const bodyHash = sha256Hex(text)

  for (let nonce = 0; ; nonce++) {
    if (leadingZeroBits(createHash("sha256").update(`${day}.${nonce}.${bodyHash}`).digest()) >= STAMP_BITS) return `${day}.${nonce}`
  }
}

function memoryStore(counts = {}, conflicts = 0, objects = {}) {
  const values = new Map(Object.entries(counts))
  const stored = new Map(Object.entries(objects))
  const puts = []
  let pendingConflicts = conflicts

  return {
    values,
    stored,
    puts,
    async putNew({ key, body, contentType }) {
      if (stored.has(key)) return false

      stored.set(key, { body, contentType })

      return true
    },
    async getCount(key) {
      return values.has(key) ? { count: values.get(key), version: `v${values.get(key)}` } : { count: 0, version: null }
    },
    async putCount(key, count, version) {
      puts.push({ key, count, version })

      if (pendingConflicts > 0) {
        pendingConflicts--

        return false
      }

      values.set(key, count)

      return true
    }
  }
}

function decodeTextPart(raw) {
  const textPart = raw.split("--b1")[1].split("\r\n\r\n")[1]

  return Buffer.from(textPart.replace(/\r\n/g, ""), "base64").toString("utf8")
}

describe("validateFeedback", () => {
  it("accepts a trimmed message without contact or images", () => {
    assert.deepEqual(validateFeedback(body({ message: "  Speed tiers are off for Tailwind  " })), { ok: true, feedback: { message: "Speed tiers are off for Tailwind", contact: "", ticket: "", images: [] } })
  })

  it("accepts a trimmed contact and detects png, jpeg and webp images", () => {
    const result = validateFeedback(body({ message: "Bug", contact: " @rain_player ", images: [PNG.toString("base64"), JPEG.toString("base64"), WEBP.toString("base64")] }))

    assert.equal(result.ok, true)
    assert.equal(result.feedback.contact, "@rain_player")
    assert.deepEqual(
      result.feedback.images.map(image => [image.type, image.extension, image.data.length]),
      [
        ["image/png", "png", 12],
        ["image/jpeg", "jpg", 8],
        ["image/webp", "webp", 16]
      ]
    )
  })

  it("accepts a null contact, ticket and images", () => {
    assert.deepEqual(validateFeedback(body({ message: "Hi", contact: null, ticket: null, images: null })), { ok: true, feedback: { message: "Hi", contact: "", ticket: "", images: [] } })
  })

  it("accepts a ticket in the UUID format", () => {
    assert.equal(validateFeedback(body({ message: "Hi", ticket: TICKET })).feedback.ticket, TICKET)
  })

  it("rejects a ticket that is not a lowercase UUID", () => {
    assert.deepEqual(validateFeedback(body({ message: "Hi", ticket: 42 })), { ok: false, error: "Invalid ticket" })
    assert.deepEqual(validateFeedback(body({ message: "Hi", ticket: "../count/2026-12-05" })), { ok: false, error: "Invalid ticket" })
    assert.deepEqual(validateFeedback(body({ message: "Hi", ticket: TICKET.toUpperCase() })), { ok: false, error: "Invalid ticket" })
  })

  it("rejects a body that is not JSON", () => {
    assert.deepEqual(validateFeedback("message=hi"), { ok: false, error: "Invalid JSON" })
  })

  it("rejects JSON that is not an object", () => {
    assert.deepEqual(validateFeedback("null"), { ok: false, error: "Invalid feedback" })
    assert.deepEqual(validateFeedback("[1]"), { ok: false, error: "Invalid feedback" })
  })

  it("rejects a missing or blank message", () => {
    assert.deepEqual(validateFeedback(body({ message: "   " })), { ok: false, error: "Message is required" })
    assert.deepEqual(validateFeedback(body({ message: 42 })), { ok: false, error: "Message is required" })
  })

  it("accepts 4000 characters and rejects 4001", () => {
    assert.equal(validateFeedback(body({ message: "a".repeat(4000) })).ok, true)
    assert.deepEqual(validateFeedback(body({ message: "a".repeat(4001) })), { ok: false, error: "Message too long" })
  })

  it("rejects a contact that is not a string, too long or has line breaks", () => {
    assert.deepEqual(validateFeedback(body({ message: "Hi", contact: 7 })), { ok: false, error: "Invalid contact" })
    assert.deepEqual(validateFeedback(body({ message: "Hi", contact: "x".repeat(101) })), { ok: false, error: "Invalid contact" })
    assert.deepEqual(validateFeedback(body({ message: "Hi", contact: "a@b.com\nBcc: c@d.com" })), { ok: false, error: "Invalid contact" })
  })

  it("rejects images that are not a list or more than three", () => {
    assert.deepEqual(validateFeedback(body({ message: "Hi", images: "abc" })), { ok: false, error: "Invalid images" })
    assert.deepEqual(validateFeedback(body({ message: "Hi", images: Array(4).fill(PNG.toString("base64")) })), { ok: false, error: "Too many images" })
  })

  it("rejects an image that is not base64", () => {
    assert.deepEqual(validateFeedback(body({ message: "Hi", images: [7] })), { ok: false, error: "Invalid image" })
    assert.deepEqual(validateFeedback(body({ message: "Hi", images: ["abc"] })), { ok: false, error: "Invalid image" })
    assert.deepEqual(validateFeedback(body({ message: "Hi", images: ["ab$d"] })), { ok: false, error: "Invalid image" })
  })

  it("rejects a file whose bytes are not png, jpeg or webp", () => {
    assert.deepEqual(validateFeedback(body({ message: "Hi", images: [GIF.toString("base64")] })), { ok: false, error: "Unsupported image" })
    assert.deepEqual(validateFeedback(body({ message: "Hi", images: [Buffer.from("RIFF0000AVI ", "latin1").toString("base64")] })), { ok: false, error: "Unsupported image" })
  })

  it("accepts images up to 2 MB in total and rejects one byte more", () => {
    const half = Buffer.concat([PNG, Buffer.alloc(MAX_IMAGES_BYTES / 2 - PNG.length)])
    const overflow = JPEG

    assert.equal(validateFeedback(body({ message: "Hi", images: [half.toString("base64"), half.toString("base64")] })).ok, true)
    assert.deepEqual(validateFeedback(body({ message: "Hi", images: [half.toString("base64"), half.toString("base64"), overflow.toString("base64")] })), { ok: false, error: "Images too large" })
  })
})

describe("feedbackCountKey", () => {
  it("uses the UTC day of the request", () => {
    assert.equal(feedbackCountKey(new Date("2026-12-04T23:59:59.000Z")), "feedback/count/2026-12-04")
  })
})

describe("reserveDailySlot", () => {
  it("creates the counter of a new day", async () => {
    const store = memoryStore()

    assert.equal(await reserveDailySlot(store, "feedback/count/2026-12-04", 5), true)
    assert.deepEqual(store.puts, [{ key: "feedback/count/2026-12-04", count: 1, version: null }])
  })

  it("increments the counter with the version it read", async () => {
    const store = memoryStore({ "feedback/count/2026-12-04": 3 })

    assert.equal(await reserveDailySlot(store, "feedback/count/2026-12-04", 5), true)
    assert.deepEqual(store.puts, [{ key: "feedback/count/2026-12-04", count: 4, version: "v3" }])
  })

  it("refuses when the day is full", async () => {
    const store = memoryStore({ "feedback/count/2026-12-04": 5 })

    assert.equal(await reserveDailySlot(store, "feedback/count/2026-12-04", 5), false)
    assert.deepEqual(store.puts, [])
  })

  it("retries after a concurrent write", async () => {
    const store = memoryStore({ "feedback/count/2026-12-04": 2 }, 2)

    assert.equal(await reserveDailySlot(store, "feedback/count/2026-12-04", 5), true)
    assert.equal(store.puts.length, 3)
    assert.equal(store.values.get("feedback/count/2026-12-04"), 3)
  })

  it("gives up after three concurrent writes", async () => {
    const store = memoryStore({}, 3)

    assert.equal(await reserveDailySlot(store, "feedback/count/2026-12-04", 5), false)
    assert.equal(store.puts.length, 3)
  })
})

describe("feedbackText", () => {
  it("lists the message, contact, ticket, image count and user agent", () => {
    assert.equal(feedbackText({ message: "Great calc", contact: "@trainer", ticket: TICKET, images: [{}, {}] }, "Mozilla/5.0"), `Great calc\n\nContact: @trainer\nTicket: ${TICKET}\nImages: 2\nUser agent: Mozilla/5.0\n`)
  })

  it("shows a dash for a missing contact, ticket and user agent and strips control characters", () => {
    assert.equal(feedbackText({ message: "Hi", contact: "", ticket: "", images: [] }, undefined), "Hi\n\nContact: -\nTicket: -\nImages: 0\nUser agent: -\n")
    assert.equal(feedbackText({ message: "Hi", contact: "", ticket: "", images: [] }, "Bot\r\nX-Evil: 1"), "Hi\n\nContact: -\nTicket: -\nImages: 0\nUser agent: Bot  X-Evil: 1\n")
  })
})

describe("buildRawEmail", () => {
  const base = { from: "feedback@vgcmulticalc.com", to: "owner@example.com", userAgent: "Mozilla/5.0", date: NOW, boundary: "b1" }

  it("writes the headers with a dated subject", () => {
    const raw = buildRawEmail({ ...base, feedback: { message: "Hi", contact: "", images: [] } })
    const headers = raw.split("\r\n\r\n")[0].split("\r\n")

    assert.deepEqual(headers, [
      "From: VGC Multi Calc <feedback@vgcmulticalc.com>",
      "To: owner@example.com",
      "Subject: VGC Multi Calc feedback 2026-12-04 15:42 UTC",
      "Date: Fri, 04 Dec 2026 15:42:07 GMT",
      "MIME-Version: 1.0",
      'Content-Type: multipart/mixed; boundary="b1"'
    ])
  })

  it("replies to the contact only when it is an email address", () => {
    const withEmail = buildRawEmail({ ...base, feedback: { message: "Hi", contact: "player@example.org", images: [] } })
    const withHandle = buildRawEmail({ ...base, feedback: { message: "Hi", contact: "@player", images: [] } })

    assert.match(withEmail, /\r\nReply-To: player@example\.org\r\n/)
    assert.doesNotMatch(withHandle, /Reply-To/)
  })

  it("encodes the text in base64 so any character survives", () => {
    const raw = buildRawEmail({ ...base, feedback: { message: "Pokémon ★ ポケモン", contact: "", images: [] } })

    assert.equal(decodeTextPart(raw), "Pokémon ★ ポケモン\n\nContact: -\nTicket: -\nImages: 0\nUser agent: Mozilla/5.0\n")
  })

  it("attaches each image with its own name and wraps lines at 76 characters", () => {
    const image = Buffer.concat([PNG, Buffer.alloc(300, 7)])
    const raw = buildRawEmail({
      ...base,
      feedback: {
        message: "Hi",
        contact: "",
        images: [
          { type: "image/png", extension: "png", data: image },
          { type: "image/jpeg", extension: "jpg", data: JPEG }
        ]
      }
    })
    const parts = raw.split("--b1")

    assert.equal(parts.length, 5)
    assert.equal(parts[4], "--\r\n")
    assert.match(parts[2], /Content-Type: image\/png; name="image-1\.png"\r\nContent-Disposition: attachment; filename="image-1\.png"\r\nContent-Transfer-Encoding: base64/)
    assert.match(parts[3], /Content-Type: image\/jpeg; name="image-2\.jpg"/)
    assert.deepEqual(Buffer.from(parts[2].split("\r\n\r\n")[1].replace(/\r\n/g, ""), "base64"), image)
    assert.ok(raw.split("\r\n").every(line => line.length <= 76 || line.startsWith("Content-")))
  })
})

describe("feedbackObjects", () => {
  it("lays out the record and the images of a ticket", () => {
    const feedback = {
      message: "Bug",
      contact: "",
      ticket: TICKET,
      images: [
        { type: "image/jpeg", extension: "jpg", data: JPEG },
        { type: "image/webp", extension: "webp", data: WEBP }
      ]
    }

    const objects = feedbackObjects(feedback, "Agent\u0007X", NOW)

    assert.deepEqual(
      objects.map(object => [object.key, object.contentType]),
      [
        [`feedback/messages/${TICKET}/feedback.json`, "application/json; charset=utf-8"],
        [`feedback/messages/${TICKET}/image-1.jpg`, "image/jpeg"],
        [`feedback/messages/${TICKET}/image-2.webp`, "image/webp"]
      ]
    )
    assert.deepEqual(JSON.parse(objects[0].body), { ticket: TICKET, date: "2026-12-04T15:42:07.000Z", message: "Bug", contact: "", userAgent: "Agent X", images: ["image-1.jpg", "image-2.webp"] })
  })
})

describe("saveFeedback", () => {
  it("writes nothing else when the record of the ticket already exists", async () => {
    const store = memoryStore({}, 0, { "a/feedback.json": { body: "old" } })

    const saved = await saveFeedback(store, [
      { key: "a/feedback.json", body: "new", contentType: "application/json" },
      { key: "a/image-1.png", body: PNG, contentType: "image/png" }
    ])

    assert.equal(saved, false)
    assert.deepEqual([...store.stored.keys()], ["a/feedback.json"])
  })
})

describe("sendFeedbackHandler", () => {
  const FEEDBACK = body({ message: "Please add Gen 3", contact: "fan@example.com", ticket: TICKET, images: [PNG.toString("base64")] })
  const HEADERS = { "x-paste-stamp": mintStamp(FEEDBACK, NOW), "cloudfront-viewer-address": "203.0.113.7:51234", "user-agent": "Mozilla/5.0" }

  function setup({ store = memoryStore(), allowRequest = () => true } = {}) {
    const sent = []
    const handler = sendFeedbackHandler({
      store,
      sendEmail: async raw => sent.push(raw),
      now: () => NOW,
      allowRequest,
      newBoundary: () => "b1",
      newTicket: () => GENERATED_TICKET,
      dailyLimit: 5,
      from: "feedback@vgcmulticalc.com",
      to: "owner@example.com"
    })

    return { handler, sent, store }
  }

  it("sends the email and counts the day", async () => {
    const { handler, sent, store } = setup()

    const response = await handler({ method: "POST", path: "/api/feedback", headers: HEADERS, body: FEEDBACK })

    assert.equal(response.statusCode, 201)
    assert.deepEqual(JSON.parse(response.body), { sent: true })
    assert.equal(sent.length, 1)
    assert.equal(decodeTextPart(sent[0]), `Please add Gen 3\n\nContact: fan@example.com\nTicket: ${TICKET}\nImages: 1\nUser agent: Mozilla/5.0\n`)
    assert.match(sent[0], /Reply-To: fan@example\.com/)
    assert.equal(store.values.get("feedback/count/2026-12-04"), 1)
  })

  it("stores the feedback and its images under the ticket before sending the email", async () => {
    const { handler, store } = setup()

    await handler({ method: "POST", path: "/api/feedback", headers: HEADERS, body: FEEDBACK })

    const record = store.stored.get(`feedback/messages/${TICKET}/feedback.json`)
    assert.equal(record.contentType, "application/json; charset=utf-8")
    assert.deepEqual(JSON.parse(record.body), { ticket: TICKET, date: "2026-12-04T15:42:07.000Z", message: "Please add Gen 3", contact: "fan@example.com", userAgent: "Mozilla/5.0", images: ["image-1.png"] })
    assert.deepEqual(store.stored.get(`feedback/messages/${TICKET}/image-1.png`), { body: PNG, contentType: "image/png" })
  })

  it("stores a feedback without ticket under a new one and mails it", async () => {
    const withoutTicket = body({ message: "Old client" })
    const { handler, sent, store } = setup()

    const response = await handler({ method: "POST", path: "/api/feedback", headers: { ...HEADERS, "x-paste-stamp": mintStamp(withoutTicket, NOW) }, body: withoutTicket })

    assert.equal(response.statusCode, 201)
    assert.equal(JSON.parse(store.stored.get(`feedback/messages/${GENERATED_TICKET}/feedback.json`).body).message, "Old client")
    assert.match(decodeTextPart(sent[0]), new RegExp(`Ticket: ${GENERATED_TICKET}`))
  })

  it("refuses a ticket that was already used without sending the email", async () => {
    const original = { body: "{}", contentType: "application/json; charset=utf-8" }
    const { handler, sent, store } = setup({ store: memoryStore({}, 0, { [`feedback/messages/${TICKET}/feedback.json`]: original }) })

    const response = await handler({ method: "POST", path: "/api/feedback", headers: HEADERS, body: FEEDBACK })

    assert.equal(response.statusCode, 409)
    assert.deepEqual(JSON.parse(response.body), { error: "Ticket already used" })
    assert.equal(sent.length, 0)
    assert.equal(store.stored.get(`feedback/messages/${TICKET}/feedback.json`), original)
    assert.equal(store.stored.has(`feedback/messages/${TICKET}/image-1.png`), false)
  })

  it("only accepts POST", async () => {
    const { handler, sent } = setup()

    const response = await handler({ method: "GET", path: "/api/feedback", headers: HEADERS, body: "" })

    assert.equal(response.statusCode, 405)
    assert.equal(sent.length, 0)
  })

  it("rejects a body over 3 MB before anything else", async () => {
    const { handler, store } = setup()

    const response = await handler({ method: "POST", path: "/api/feedback", headers: HEADERS, body: "a".repeat(3145729) })

    assert.equal(response.statusCode, 413)
    assert.deepEqual(store.puts, [])
  })

  it("rejects a request without a valid stamp", async () => {
    const { handler, sent } = setup()

    const response = await handler({ method: "POST", path: "/api/feedback", headers: { ...HEADERS, "x-paste-stamp": "1.1" }, body: FEEDBACK })

    assert.equal(response.statusCode, 400)
    assert.deepEqual(JSON.parse(response.body), { error: "Invalid request" })
    assert.equal(sent.length, 0)
  })

  it("rejects a client over its own limit", async () => {
    const keys = []
    const { handler, sent } = setup({ allowRequest: key => keys.push(key) && false })

    const response = await handler({ method: "POST", path: "/api/feedback", headers: HEADERS, body: FEEDBACK })

    assert.equal(response.statusCode, 429)
    assert.deepEqual(JSON.parse(response.body), { error: "Too many requests" })
    assert.deepEqual(keys, ["203.0.113.7"])
    assert.equal(sent.length, 0)
  })

  it("rejects invalid feedback without counting the day", async () => {
    const invalidBody = body({ message: "" })
    const { handler, store } = setup()

    const response = await handler({ method: "POST", path: "/api/feedback", headers: { ...HEADERS, "x-paste-stamp": mintStamp(invalidBody, NOW) }, body: invalidBody })

    assert.equal(response.statusCode, 400)
    assert.deepEqual(JSON.parse(response.body), { error: "Message is required" })
    assert.deepEqual(store.puts, [])
  })

  it("refuses once the day has five feedbacks", async () => {
    const { handler, sent } = setup({ store: memoryStore({ "feedback/count/2026-12-04": 5 }) })

    const response = await handler({ method: "POST", path: "/api/feedback", headers: HEADERS, body: FEEDBACK })

    assert.equal(response.statusCode, 429)
    assert.deepEqual(JSON.parse(response.body), { error: "Daily limit reached" })
    assert.equal(sent.length, 0)
  })
})
