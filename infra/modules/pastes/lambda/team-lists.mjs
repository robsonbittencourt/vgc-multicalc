import { readGameData } from "./meta/game-data.mjs"
import { s3MetaStore } from "./meta/s3-store.mjs"
import { buildTeamLists } from "./team-lists-job.mjs"
import { s3TeamListsStore } from "./team-lists-store.mjs"

const store = s3TeamListsStore(process.env.PASTES_BUCKET)
const metaStore = s3MetaStore(process.env.PASTES_BUCKET)

export const handler = async event => {
  const keys = new Set(event.Records.map(record => decodeURIComponent(record.s3.object.key.replace(/\+/g, " "))))

  const gameData = await readGameData(metaStore)

  for (const key of keys) console.warn(JSON.stringify(await buildTeamLists({ store, gameData, key, now: Date.now() })))
}
