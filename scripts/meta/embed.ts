import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import * as prettier from "prettier"
import { toID } from "@data/id"
import { MOVESETS } from "@data/moveset-data"
import { POKEMON_MOVESETS } from "@data/pokemon-moveset"

const DATA_FOLDER = fileURLToPath(new URL("../../src/domain/data/", import.meta.url))
const source = process.argv[2]

if (!source) {
  console.error("Usage: npm run meta-embed -- <meta file or URL>")
  process.exit(1)
}

embed()

async function embed() {
  const meta = JSON.parse(source.startsWith("https://") ? await (await fetch(source)).text() : readFileSync(source, "utf8"))
  const metaMovesById = Object.fromEntries(Object.entries<{ moves: string[]; items: string[] }>(meta.metaMoves).map(([name, used]) => [toID(name), used]))

  const movesets = Object.fromEntries(Object.entries(MOVESETS).map(([name, set]) => [name, meta.sets[name] ?? set]))
  const pokemonMovesets = Object.fromEntries(
    Object.entries(POKEMON_MOVESETS).map(([id, data]) => {
      const used = metaMovesById[id]

      return [id, used ? { ...data, metaMoves: used.moves, metaItems: used.items } : data]
    })
  )

  await replaceObject("moveset-data.ts", "export const MOVESETS = ", movesets, " as const satisfies Record<string, Moveset>")
  await replaceObject("pokemon-moveset.ts", "export const POKEMON_MOVESETS: Record<string, PokemonMoveset> = ", pokemonMovesets)
  await write(
    "embedded-meta.ts",
    `import { Meta } from "@data/meta"

  export const EMBEDDED_META: Meta = ${JSON.stringify({ regulation: meta.regulation, generatedAt: meta.generatedAt, usage: meta.usage, sets: {}, metaMoves: {}, speed: meta.speed })}`
  )

  console.log(`Meta of ${meta.generatedAt} embedded: ${Object.keys(meta.sets).length} sets, ${meta.usage.length} Pokémon in the usage list`)
}

async function replaceObject(file: string, declaration: string, value: object, suffix = "") {
  const content = readFileSync(`${DATA_FOLDER}${file}`, "utf8")
  const start = content.indexOf(declaration)

  if (start === -1) throw new Error(`"${declaration}" not found in ${file}`)

  const bodyStart = start + declaration.length
  const end = content.indexOf(`\n}${suffix}`, bodyStart)

  if (end === -1) throw new Error(`End of "${declaration}" not found in ${file}`)

  await write(file, `${content.slice(0, bodyStart)}${JSON.stringify(value, null, 2)}${content.slice(end + 2)}`)
}

async function write(file: string, content: string) {
  const path = `${DATA_FOLDER}${file}`

  writeFileSync(path, await prettier.format(content, { ...(await prettier.resolveConfig(path)), filepath: path }))
}
