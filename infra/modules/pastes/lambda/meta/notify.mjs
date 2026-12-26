import { dailyEmail, problemsOf } from "./email.mjs"

const EMAIL_MARGIN_MS = 30000

export async function runAndNotify({ run, send, level, environment, regulation, logGroup, remainingMs, warn, readCollection }) {
  async function notify(outcome) {
    try {
      const collection = await readCollection()
      const isNeeded = level === "all" || (level === "errors" && (outcome.error || problemsOf({ ...outcome, collection }).length))

      if (isNeeded) await send(dailyEmail({ environment, regulation, logGroup, collection, ...outcome }))
    } catch (error) {
      warn(`Email not sent: ${error.message}`)
    }
  }

  try {
    const result = await beforeDeadline(run(), remainingMs - EMAIL_MARGIN_MS)

    await notify({ result })

    return result
  } catch (error) {
    await notify({ error })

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
