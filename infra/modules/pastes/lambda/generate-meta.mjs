import { readFileSync } from "node:fs"
import { getJson, getText } from "./meta/http.mjs"
import { runMeta } from "./meta/job.mjs"
import { limitlessClient } from "./meta/limitless.mjs"
import { runAndNotify } from "./meta/notify.mjs"
import { publishLimitlessTeams } from "./meta/publish-limitless.mjs"
import { s3MetaStore } from "./meta/s3-store.mjs"
import { sesSender } from "./meta/ses-sender.mjs"
import { s3PasteStore } from "./s3-store.mjs"

const gameData = JSON.parse(readFileSync(new URL("./meta/game-data.json", import.meta.url), "utf8"))
const store = s3MetaStore(process.env.PASTES_BUCKET)
const pastes = s3PasteStore(process.env.PASTES_BUCKET)
const publishTeams = teams => publishLimitlessTeams({ store, pastes, regulation, ...teams })
const send = sesSender({ from: process.env.EMAIL_SENDER, to: process.env.EMAIL_RECIPIENT })
const regulation = process.env.CURRENT_TEAM_REGULATION
const warn = message => console.warn(message)

export const handler = async (event, context) => {
  const result = await runAndNotify({
    run: () => runMeta({ store, regulation, gameData, now: Date.now(), getLimitless: limitlessClient(), getJson, getText, warn, publishTeams, force: event?.force === true }),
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
