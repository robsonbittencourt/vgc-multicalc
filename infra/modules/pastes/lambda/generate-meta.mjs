import { readFileSync } from "node:fs"
import { readReport } from "./collect/report.mjs"
import { getJson, getText } from "./meta/http.mjs"
import { runMeta } from "./meta/job.mjs"
import { runAndNotify } from "./meta/notify.mjs"
import { s3MetaStore } from "./meta/s3-store.mjs"
import { sesSender } from "./meta/ses-sender.mjs"

const gameData = JSON.parse(readFileSync(new URL("./meta/game-data.json", import.meta.url), "utf8"))
const store = s3MetaStore(process.env.PASTES_BUCKET)
const send = sesSender({ from: process.env.EMAIL_SENDER, to: process.env.EMAIL_RECIPIENT })
const regulation = process.env.CURRENT_TEAM_REGULATION
const warn = message => console.warn(message)

export const handler = async (event, context) => {
  const now = Date.now()
  const result = await runAndNotify({
    run: () => runMeta({ store, regulation, gameData, now, getJson, getText, warn, force: event?.force === true }),
    readCollection: () => readReport(store, new Date(now).toISOString().slice(0, 10)),
    send,
    level: process.env.EMAIL_LEVEL,
    environment: process.env.ENVIRONMENT,
    regulation,
    logGroup: context.logGroupName,
    remainingMs: context.getRemainingTimeInMillis(),
    warn
  })

  console.warn(JSON.stringify(result))

  return result
}
