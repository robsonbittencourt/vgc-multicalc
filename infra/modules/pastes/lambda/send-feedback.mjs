import { randomBytes, randomUUID } from "node:crypto"
import { requestLimiter } from "./core.mjs"
import { FEEDBACK_REQUESTS_PER_WINDOW, FEEDBACK_WINDOW_MS } from "./feedback-core.mjs"
import { sendFeedbackHandler } from "./feedback-handlers.mjs"
import { s3FeedbackStore, sesRawSender } from "./feedback-store.mjs"
import { fromFunctionUrlEvent, withRejectionLog } from "./handlers.mjs"

const sendFeedback = withRejectionLog(
  sendFeedbackHandler({
    store: s3FeedbackStore(process.env.PASTES_BUCKET),
    sendEmail: sesRawSender(process.env.FEEDBACK_SENDER),
    now: () => new Date(),
    allowRequest: requestLimiter(FEEDBACK_REQUESTS_PER_WINDOW, FEEDBACK_WINDOW_MS),
    newBoundary: () => `feedback-${randomBytes(12).toString("hex")}`,
    newTicket: () => randomUUID(),
    dailyLimit: Number(process.env.FEEDBACK_DAILY_LIMIT),
    from: process.env.FEEDBACK_SENDER,
    to: process.env.FEEDBACK_RECIPIENT
  }),
  console.warn
)

export const handler = async event => sendFeedback(fromFunctionUrlEvent(event))
