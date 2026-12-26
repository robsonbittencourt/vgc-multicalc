import type { BoxState, CustomSet } from "@store/custom-set"

export function readUserData() {
  if (typeof localStorage === "undefined") return null
  const raw = localStorage.getItem("userData")

  if (!raw) return null

  try {
    const parsed = JSON.parse(raw)

    return typeof parsed === "object" && parsed !== null ? parsed : null
  } catch {
    return null
  }
}

export function readGameData() {
  const userData = readUserData()
  return userData?.["champions"] ?? null
}

export function writeGameData(gameData: object) {
  if (typeof localStorage === "undefined") return
  const userData = readUserData() ?? {}
  userData["champions"] = { ...userData["champions"], ...gameData }
  localStorage.setItem("userData", JSON.stringify(userData))
}

export function writeTopLevel(patch: object) {
  if (typeof localStorage === "undefined") return
  const userData = readUserData() ?? {}
  Object.assign(userData, patch)
  localStorage.setItem("userData", JSON.stringify(userData))
}

export function readCustomSets(): CustomSet[] {
  const gameData = readGameData()
  return gameData?.customSets ?? []
}

export function readBoxes(): BoxState[] {
  const gameData = readGameData()
  return gameData?.boxes ?? defaultBoxes()
}

export function defaultBoxes(): BoxState[] {
  return [1, 2, 3].map(number => ({ number, name: "" }))
}

export function readActiveBox(): number {
  const gameData = readGameData()
  return gameData?.activeBox ?? 0
}

export function writeBoxes(boxes: BoxState[], activeBox: number) {
  writeGameData({ boxes, activeBox })
}

export function writeCustomSets(customSets: CustomSet[]) {
  writeGameData({ customSets })
}
