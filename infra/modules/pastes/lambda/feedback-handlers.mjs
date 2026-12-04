import { clientAddress, clientKey, isValidStamp } from "./core.mjs"
import { buildRawEmail, feedbackCountKey, MAX_FEEDBACK_BODY_BYTES, reserveDailySlot, validateFeedback } from "./feedback-core.mjs"

const JSON_HEADERS = { "content-type": "application/json", "cache-control": "no-store" }

export function sendFeedbackHandler({ store, sendEmail, now, allowRequest, newBoundary, dailyLimit, from, to }) {
  return async request => {
    if (request.method !== "POST") return json(405, { error: "Method not allowed" })
    if (Buffer.byteLength(request.body, "utf8") > MAX_FEEDBACK_BODY_BYTES) return json(413, { error: "Body too large" })

    const requestTime = now()

    if (!isValidStamp(request.headers["x-paste-stamp"], request.body, requestTime)) return json(400, { error: "Invalid request" })
    if (!allowRequest(clientKey(clientAddress(request.headers)), requestTime)) return json(429, { error: "Too many requests" })

    const validation = validateFeedback(request.body)

    if (!validation.ok) return json(400, { error: validation.error })
    if (!(await reserveDailySlot(store, feedbackCountKey(requestTime), dailyLimit))) return json(429, { error: "Daily limit reached" })

    await sendEmail(buildRawEmail({ from, to, feedback: validation.feedback, userAgent: request.headers["user-agent"], date: requestTime, boundary: newBoundary() }))

    return json(201, { sent: true })
  }
}

function json(statusCode, value) {
  return { statusCode, headers: JSON_HEADERS, body: JSON.stringify(value) }
}
