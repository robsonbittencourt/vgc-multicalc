import { Injectable } from "@angular/core"
import { postJson, serverReason } from "@app/services/paste.service"

const FEEDBACK_API = "/api/feedback"
const DAILY_LIMIT_REASON = ": Daily limit reached"

export const MAX_FEEDBACK_MESSAGE_LENGTH = 4000
export const MAX_FEEDBACK_CONTACT_LENGTH = 100

export interface FeedbackRequest {
  message: string
  contact: string
  images: string[]
}

export class FeedbackRejectedError extends Error {
  constructor(
    readonly status: number,
    readonly reason: string
  ) {
    super(`Feedback not sent (${status}${reason})`)
    this.name = "FeedbackRejectedError"
  }
}

@Injectable({ providedIn: "root" })
export class FeedbackService {
  async send(feedback: FeedbackRequest): Promise<void> {
    const response = await postJson(FEEDBACK_API, feedback)

    if (response.ok) return

    throw new FeedbackRejectedError(response.status, await serverReason(response))
  }
}

export function feedbackErrorMessage(error: unknown): string {
  if (!(error instanceof FeedbackRejectedError)) return "Feedback not sent. Check your connection and try again."
  if (error.status === 429 && error.reason === DAILY_LIMIT_REASON) return "Feedback is closed for today. Try again tomorrow."
  if (error.status === 429) return "Too many feedbacks from you. Try again in an hour."
  if (error.status === 413) return "The images are too large. Remove one and try again."

  return "Feedback not sent. Try again later."
}
