import { writeFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { loadGameData } from "./game-data"

const outputFile = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL("../../dist/game-data.json", import.meta.url))

writeFileSync(outputFile, JSON.stringify(loadGameData()))

console.log(`Game data written to ${outputFile}`)
