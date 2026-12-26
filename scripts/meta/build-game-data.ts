import { writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { loadGameData } from "./game-data"

const outputFile = fileURLToPath(new URL("../../infra/modules/pastes/lambda/meta/game-data.json", import.meta.url))

writeFileSync(outputFile, JSON.stringify(loadGameData()))

console.log(`Game data written to ${outputFile}`)
