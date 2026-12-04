import { readUserData, writeTopLevel } from "@store/utils/user-data-storage"

export type DatePartOrder = "mdy" | "dmy" | "ymd"

export type PageSelection = "Staff" | "OTS" | "Both"

export type AgeDivision = "Juniors" | "Seniors" | "Masters"

export interface TeamListPlayerInfo {
  playerName: string
  ageDivision: AgeDivision
  pageSelection: PageSelection
  trainerName: string
  playerId: string
  battleTeamName: string
  dateOfBirth: string
  datePartOrder: DatePartOrder
  switchProfileName: string
  supportId: string
}

export function detectDatePartOrder(locale: string = navigator.language): DatePartOrder {
  const parts = new Intl.DateTimeFormat(locale, { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(new Date(2000, 0, 15))
  const order = parts.filter(p => p.type === "day" || p.type === "month" || p.type === "year").map(p => p.type[0])

  if (order[0] === "y") return "ymd"
  if (order[0] === "d") return "dmy"

  return "mdy"
}

export function dateFormatPlaceholder(order: DatePartOrder): string {
  if (order === "dmy") return "DD/MM/YYYY"
  if (order === "ymd") return "YYYY/MM/DD"

  return "MM/DD/YYYY"
}

export function maskDate(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8)

  if (digits.length > 4) return digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4)
  if (digits.length > 2) return digits.slice(0, 2) + "/" + digits.slice(2)

  return digits
}

export function readTeamListPlayerInfo(datePartOrder: DatePartOrder, teamName?: string): TeamListPlayerInfo {
  const saved: Partial<TeamListPlayerInfo> = readUserData()?.teamListPlayerInfo ?? {}

  return {
    playerName: saved.playerName ?? "",
    ageDivision: saved.ageDivision ?? "Masters",
    pageSelection: saved.pageSelection ?? "Both",
    trainerName: saved.trainerName ?? "",
    playerId: saved.playerId ?? "",
    battleTeamName: teamName ?? saved.battleTeamName ?? "",
    dateOfBirth: saved.dateOfBirth ?? "",
    datePartOrder,
    switchProfileName: saved.switchProfileName ?? "",
    supportId: saved.supportId ?? ""
  }
}

export function saveTeamListPlayerInfo(info: TeamListPlayerInfo) {
  writeTopLevel({ teamListPlayerInfo: info })
}
