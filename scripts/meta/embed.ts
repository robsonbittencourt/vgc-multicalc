import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import * as prettier from "prettier"
import { CURRENT_TEAM_REGULATION } from "@data/community-teams/current-team-regulation"
import { toID } from "@data/id"
import { parseMeta } from "@data/meta"
import { MOVESETS } from "@data/moveset-data"
import { POKEMON_MOVESETS } from "@data/pokemon-moveset"

const DATA_FOLDER = fileURLToPath(new URL("../../src/domain/data/", import.meta.url))
const REQUEST_TIMEOUT_MS = 20000
const source = process.argv[2] ?? `${process.env["API_ORIGIN"] ?? "https://vgcmulticalc.com"}/api/meta/${CURRENT_TEAM_REGULATION.toLowerCase()}.json`

embed().catch(error => {
  console.error(`Meta not embedded: ${error.message}`)
  process.exit(1)
})

async function embed() {
  const meta = parseMeta(JSON.parse(await readSource()))

  if (!meta) throw new Error(`${source} is not a meta file`)
  if (meta.regulation !== CURRENT_TEAM_REGULATION) throw new Error(`${source} is from ${meta.regulation}, not ${CURRENT_TEAM_REGULATION}`)

  const metaMovesById = Object.fromEntries(Object.entries(meta.metaMoves).map(([name, used]) => [toID(name), used]))

  const movesets = Object.fromEntries(Object.entries(MOVESETS).map(([name, set]) => [name, meta.sets[name] ?? set]))
  const pokemonMovesets = Object.fromEntries(
    Object.entries(POKEMON_MOVESETS).map(([id, data]) => {
      const used = metaMovesById[id]

      return [id, used ? { ...data, metaMoves: used.moves, metaItems: used.items } : data]
    })
  )

  const files = await Promise.all([
    replaceObject("moveset-data.ts", "export const MOVESETS = ", movesets, " as const satisfies Record<string, Moveset>"),
    replaceObject("pokemon-moveset.ts", "export const POKEMON_MOVESETS: Record<string, PokemonMoveset> = ", pokemonMovesets),
    formatted(
      "embedded-meta.ts",
      `import { Meta } from "@data/meta"

  export const EMBEDDED_META: Meta = ${JSON.stringify({ regulation: meta.regulation, generatedAt: meta.generatedAt, usage: meta.usage, sets: {}, metaMoves: {}, speed: meta.speed })}`
    )
  ])

  files.forEach(({ path, content }) => writeFileSync(path, content))

  console.log(`Meta of ${meta.generatedAt} embedded: ${Object.keys(meta.sets).length} sets, ${meta.usage.length} Pokémon in the usage list`)
}

async function readSource(): Promise<string> {
  if (!source.startsWith("https://")) return readFileSync(source, "utf8")

  const response = await fetch(source, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })

  if (!response.ok) throw new Error(`${source} answered ${response.status}`)

  return response.text()
}

function replaceObject(file: string, declaration: string, value: object, suffix = "") {
  const content = readFileSync(`${DATA_FOLDER}${file}`, "utf8")
  const start = content.indexOf(declaration)

  if (start === -1) throw new Error(`"${declaration}" not found in ${file}`)

  const bodyStart = start + declaration.length
  const end = content.indexOf(`\n}${suffix}`, bodyStart)

  if (end === -1) throw new Error(`End of "${declaration}" not found in ${file}`)

  return formatted(file, `${content.slice(0, bodyStart)}${JSON.stringify(value, null, 2)}${content.slice(end + 2)}`)
}

async function formatted(file: string, content: string) {
  const path = `${DATA_FOLDER}${file}`

  return { path, content: await prettier.format(content, { ...(await prettier.resolveConfig(path)), filepath: path }) }
}
