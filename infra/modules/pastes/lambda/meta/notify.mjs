import { failureEmail, successEmail } from "./email.mjs"

const EMAIL_MARGIN_MS = 30000

export async function runAndNotify({ run, send, level, environment, regulation, logGroup, remainingMs, warn }) {
  async function notify(email) {
    try {
      await send(email)
    } catch (error) {
      warn(`Email not sent: ${error.message}`)
    }
  }

  try {
    const result = await beforeDeadline(run(), remainingMs - EMAIL_MARGIN_MS)

    if (level === "all") await notify(successEmail({ environment, result }))

    return result
  } catch (error) {
    if (level !== "off") await notify(failureEmail({ environment, regulation, error, logGroup }))

    throw error
  }
}

async function beforeDeadline(work, milliseconds) {
  let timer
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("The generation did not finish in time")), milliseconds)
  })

  try {
    return await Promise.race([work, deadline])
  } finally {
    clearTimeout(timer)
  }
}
