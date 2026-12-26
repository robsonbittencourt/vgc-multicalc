import { CloudFrontClient, CreateInvalidationCommand } from "@aws-sdk/client-cloudfront"
import { collectTeams } from "./collect/job.mjs"
import { refreshedPaths } from "./collect/refreshed-paths.mjs"
import { readGameData } from "./meta/game-data.mjs"
import { limitlessClient } from "./meta/limitless.mjs"
import { s3MetaStore } from "./meta/s3-store.mjs"
import { s3PasteStore } from "./s3-store.mjs"

const TIME_MARGIN_MS = 240000

const store = s3MetaStore(process.env.PASTES_BUCKET)
const pastes = s3PasteStore(process.env.PASTES_BUCKET)
const cloudFront = new CloudFrontClient({})

export const handler = async (_event, context) => {
  const result = await collectTeams({
    store,
    pastes,
    gameData: await readGameData(store),
    regulation: process.env.CURRENT_TEAM_REGULATION,
    now: Date.now(),
    hasTime: () => context.getRemainingTimeInMillis() > TIME_MARGIN_MS,
    getLimitless: limitlessClient(),
    refresh
  })

  console.warn(JSON.stringify(result))

  return result
}

async function refresh(pasteIds) {
  const paths = refreshedPaths(pasteIds)

  await cloudFront.send(new CreateInvalidationCommand({ DistributionId: process.env.DISTRIBUTION_ID, InvalidationBatch: { CallerReference: `collect-teams-${Date.now()}`, Paths: { Quantity: paths.length, Items: paths } } }))
}
