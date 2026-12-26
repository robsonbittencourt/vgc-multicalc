export const GAME_DATA_KEY = "meta/game-data.json"

export async function readGameData(store) {
  const gameData = await store.getJson(GAME_DATA_KEY)

  if (!gameData) throw new Error(`${GAME_DATA_KEY} not found: deploy the site to publish it`)

  return gameData
}
