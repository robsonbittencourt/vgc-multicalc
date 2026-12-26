const ATTEMPTS = 3
const RETRY_MS = 1000
const VR_INTERVAL_MS = 1000
const USER_AGENT = "Mozilla/5.0"

export class PostponedError extends Error {}

const wait = milliseconds => new Promise(done => setTimeout(done, milliseconds))

export function createDownloads({ store, limit, hasTime, request = fetch, pause = wait }) {
  let downloaded = 0

  async function read(url, options = {}) {
    let problem

    for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
      try {
        const response = await request(url, { ...options, headers: { "user-agent": USER_AGENT, ...options.headers } })

        if (response.ok) return response
        if (response.status === 404) return null

        problem = `${response.status} ${url}`
      } catch (error) {
        problem = `${error.message} ${url}`
      }

      if (attempt < ATTEMPTS) await pause(RETRY_MS * attempt)
    }

    throw new Error(problem)
  }

  async function paste(folder, id, url, interval) {
    const key = `collect/pastes/${folder}/${id}.json`
    const saved = await store.getJson(key)

    if (saved) return saved
    if (downloaded >= limit || !hasTime()) throw new PostponedError(key)

    downloaded++

    const response = await read(url)
    const content = response && (await response.json())

    if (content) await store.putJson(key, content)
    if (interval) await pause(interval)

    return content
  }

  return {
    text: async url => (await read(url))?.text() ?? null,
    postJson: async (url, body) => (await read(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }))?.json() ?? null,
    pokepaste: id => paste("pokepaste", id, `https://pokepast.es/${id}/json`),
    vrpaste: id => paste("vrpastes", id, `https://vrpaste-backend.vercel.app/api/paste/${id}?lang=english`, VR_INTERVAL_MS),
    downloaded: () => downloaded
  }
}
