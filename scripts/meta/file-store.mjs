import { mkdir, readFile, readdir, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"

export function fileStore(directory) {
  async function putText(key, text) {
    const file = resolve(directory, key)

    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, text)
  }

  return {
    async getJson(key) {
      try {
        return JSON.parse(await readFile(resolve(directory, key), "utf8"))
      } catch (error) {
        if (error.code === "ENOENT") return null

        throw error
      }
    },

    async listKeys(prefix) {
      return (await readdir(resolve(directory, prefix))).sort().map(file => `${prefix}${file}`)
    },

    putJson: (key, value) => putText(key, JSON.stringify(value)),

    putText
  }
}
