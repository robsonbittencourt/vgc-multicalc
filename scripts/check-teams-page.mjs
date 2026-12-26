import { existsSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), "..", process.env.DIST_DIR ?? "dist/browser")
const TEAM_ROW = /data-cy="community-team-(compact|mobile)"/g

const pages = [".", ...readdirSync(DIST).filter(folder => folder !== "how-to-use")].map(folder => join(DIST, folder, "teams/index.html")).filter(existsSync)
const empty = pages.filter(page => !readFileSync(page, "utf8").match(TEAM_ROW))

if (!pages.length || empty.length) {
  console.error(`The Teams page was built without teams. The list could not be read from the API.\n${empty.join("\n")}`)
  process.exit(1)
}

console.log(`${pages.length} Teams pages built with teams`)
