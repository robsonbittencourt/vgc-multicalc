import { execFile } from "node:child_process"
import { copyFileSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"
import { getJson, getText } from "../../infra/modules/pastes/lambda/meta/http.mjs"
import { runMeta } from "../../infra/modules/pastes/lambda/meta/job.mjs"
import { limitlessClient, updateLimitless } from "../../infra/modules/pastes/lambda/meta/limitless.mjs"
import { REGULATIONS } from "../../infra/modules/pastes/lambda/meta/regulations.mjs"
import { fileStore } from "./file-store.mjs"

const ENVIRONMENTS = {
  dev: { bucket: "vgcmulticalc-dev-pastes", origin: "https://daxlgsrbxnzt9.cloudfront.net" },
  prod: { bucket: "vgcmulticalc-pastes", origin: "https://vgcmulticalc.com" }
}
const SYNCED_PREFIXES = ["teams/entries", "meta"]
const PASTES_PREFIX = "api/pastes/"

const run = promisify(execFile)
const root = fileURLToPath(new URL("../..", import.meta.url))
const [environmentName, ...options] = process.argv.slice(2)

const environment = ENVIRONMENTS[environmentName]

if (!environment) throw new Error("Usage: npm run meta -- <dev|prod> [--offline]")

const directory = resolve(root, "tmp/meta", environmentName)
const gameData = JSON.parse(readFileSync(resolve(root, "infra/modules/pastes/lambda/meta/game-data.json"), "utf8"))
const offline = options.includes("--offline")

const files = fileStore(directory)
const store = {
  ...files,
  async getJson(key) {
    const saved = await files.getJson(key)

    if (saved || !key.startsWith(PASTES_PREFIX)) return saved

    const paste = await getJson(`${environment.origin}/${key}`)

    await files.putJson(key, paste)

    return paste
  }
}

if (!offline) await Promise.all(SYNCED_PREFIXES.map(prefix => run("aws", ["s3", "sync", `s3://${environment.bucket}/${prefix}`, `${directory}/${prefix}`, "--delete", "--only-show-errors"])))

const now = Date.now()

if (!offline) await updateLimitless({ store, get: limitlessClient(), since: REGULATIONS[gameData.regulation].start, now })

const result = await runMeta({
  store,
  regulation: gameData.regulation,
  gameData,
  now,
  getJson,
  getText,
  warn: message => console.warn(message),
  force: true
})
const report = resolve(root, "meta-report.html")

copyFileSync(resolve(directory, `meta/reports/${gameData.regulation.toLowerCase()}.html`), report)

console.log(result)
console.log(`Report: ${report}`)
