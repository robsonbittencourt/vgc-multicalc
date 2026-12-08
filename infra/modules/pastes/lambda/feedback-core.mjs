export const MAX_FEEDBACK_BODY_BYTES = 3145728
export const MAX_MESSAGE_LENGTH = 4000
export const MAX_CONTACT_LENGTH = 100
export const MAX_IMAGES = 3
export const MAX_IMAGES_BYTES = 2097152
export const FEEDBACK_REQUESTS_PER_WINDOW = 2
export const FEEDBACK_WINDOW_MS = 3600000
export const FEEDBACK_SUBJECT = "VGC Multi Calc feedback"

const MAX_USER_AGENT_LENGTH = 300
const MAX_RESERVE_ATTEMPTS = 3
const LINE_LENGTH = 76
const CRLF = "\r\n"
const BASE64_PATTERN = /^[A-Za-z0-9+/]+={0,2}$/
const CONTROL_CHARACTER = /[\u0000-\u001f\u007f]/
const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/g
const TICKET_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
const EMAIL_PATTERN = /^[^\s@<>",;:()[\]\\]+@[^\s@<>",;:()[\]\\]+\.[^\s@<>",;:()[\]\\]+$/

const IMAGE_FORMATS = [
  { type: "image/png", extension: "png", matches: bytes => startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]) },
  { type: "image/jpeg", extension: "jpg", matches: bytes => startsWith(bytes, [0xff, 0xd8, 0xff]) },
  { type: "image/webp", extension: "webp", matches: bytes => bytes.length >= 12 && bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP" }
]

export function validateFeedback(rawBody) {
  let body

  try {
    body = JSON.parse(rawBody)
  } catch {
    return invalid("Invalid JSON")
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) return invalid("Invalid feedback")

  const message = typeof body.message === "string" ? body.message.trim() : ""

  if (!message) return invalid("Message is required")
  if (message.length > MAX_MESSAGE_LENGTH) return invalid("Message too long")

  const contact = readContact(body.contact)

  if (contact === null) return invalid("Invalid contact")

  const ticket = readTicket(body.ticket)

  if (ticket === null) return invalid("Invalid ticket")

  const images = readImages(body.images)

  if (!images.ok) return images

  return { ok: true, feedback: { message, contact, ticket, images: images.images } }
}

function readContact(value) {
  if (value === undefined || value === null) return ""
  if (typeof value !== "string") return null

  const contact = value.trim()

  if (contact.length > MAX_CONTACT_LENGTH || CONTROL_CHARACTER.test(contact)) return null

  return contact
}

function readTicket(value) {
  if (value === undefined || value === null) return ""
  if (typeof value !== "string" || !TICKET_PATTERN.test(value)) return null

  return value
}

function readImages(value) {
  if (value === undefined || value === null) return { ok: true, images: [] }
  if (!Array.isArray(value)) return invalid("Invalid images")
  if (value.length > MAX_IMAGES) return invalid("Too many images")

  const images = []
  let totalBytes = 0

  for (const encoded of value) {
    if (typeof encoded !== "string" || encoded.length % 4 !== 0 || !BASE64_PATTERN.test(encoded)) return invalid("Invalid image")

    const data = Buffer.from(encoded, "base64")
    const format = IMAGE_FORMATS.find(candidate => candidate.matches(data))

    if (!format) return invalid("Unsupported image")

    totalBytes += data.length

    if (totalBytes > MAX_IMAGES_BYTES) return invalid("Images too large")

    images.push({ type: format.type, extension: format.extension, data })
  }

  return { ok: true, images }
}

function startsWith(bytes, signature) {
  return bytes.length >= signature.length && signature.every((byte, index) => bytes[index] === byte)
}

function invalid(error) {
  return { ok: false, error }
}

export function feedbackCountKey(date) {
  return `feedback/count/${date.toISOString().slice(0, 10)}`
}

export async function reserveDailySlot(store, key, limit) {
  for (let attempt = 0; attempt < MAX_RESERVE_ATTEMPTS; attempt++) {
    const { count, version } = await store.getCount(key)

    if (count >= limit) return false
    if (await store.putCount(key, count + 1, version)) return true
  }

  return false
}

export function feedbackText(feedback, userAgent) {
  const agent = cleanUserAgent(userAgent)

  return `${feedback.message}\n\nContact: ${feedback.contact || "-"}\nTicket: ${feedback.ticket || "-"}\nImages: ${feedback.images.length}\nUser agent: ${agent || "-"}\n`
}

function cleanUserAgent(userAgent) {
  return String(userAgent ?? "")
    .replace(CONTROL_CHARACTERS, " ")
    .slice(0, MAX_USER_AGENT_LENGTH)
}

export function feedbackObjects(feedback, userAgent, date) {
  const folder = `feedback/messages/${feedback.ticket}`
  const images = feedback.images.map((image, index) => ({ key: `${folder}/image-${index + 1}.${image.extension}`, body: image.data, contentType: image.type }))
  const record = {
    ticket: feedback.ticket,
    date: date.toISOString(),
    message: feedback.message,
    contact: feedback.contact,
    userAgent: cleanUserAgent(userAgent),
    images: images.map(image => image.key.slice(folder.length + 1))
  }

  return [{ key: `${folder}/feedback.json`, body: JSON.stringify(record, null, 2), contentType: "application/json; charset=utf-8" }, ...images]
}

export async function saveFeedback(store, objects) {
  const [record, ...images] = objects

  if (!(await store.putNew(record))) return false

  for (const image of images) {
    await store.putNew(image)
  }

  return true
}

export function buildRawEmail({ from, to, feedback, userAgent, date, boundary }) {
  const replyTo = EMAIL_PATTERN.test(feedback.contact) ? [`Reply-To: ${feedback.contact}`] : []
  const headers = [
    `From: VGC Multi Calc <${from}>`,
    `To: ${to}`,
    ...replyTo,
    `Subject: ${FEEDBACK_SUBJECT} ${date.toISOString().slice(0, 16).replace("T", " ")} UTC`,
    `Date: ${date.toUTCString()}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`
  ]
  const textPart = ["Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrapBase64(Buffer.from(feedbackText(feedback, userAgent), "utf8"))]
  const imageParts = feedback.images.map((image, index) => {
    const filename = `image-${index + 1}.${image.extension}`

    return [`Content-Type: ${image.type}; name="${filename}"`, `Content-Disposition: attachment; filename="${filename}"`, "Content-Transfer-Encoding: base64", "", wrapBase64(image.data)]
  })
  const parts = [textPart, ...imageParts].map(part => [`--${boundary}`, ...part].join(CRLF))

  return [...headers, "", ...parts, `--${boundary}--`, ""].join(CRLF)
}

function wrapBase64(data) {
  const encoded = data.toString("base64")
  const lines = []

  for (let start = 0; start < encoded.length; start += LINE_LENGTH) {
    lines.push(encoded.slice(start, start + LINE_LENGTH))
  }

  return lines.join(CRLF)
}
