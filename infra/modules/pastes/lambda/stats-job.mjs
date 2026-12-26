import { teamEntryKey, teamIndexEntry } from "./core.mjs"
import { aliasesKey, countUses, dailyStatsKey, lastDays, logPrefix, nextRefresh, RANKING_DAYS, ranking, rankingKey, resolveAliases, sumCounts, totalsKey, usedPasteIds } from "./stats-core.mjs"

export async function runTeamStats({ store, distributionId, day, now }) {
  const logKeys = await store.listLogKeys(logPrefix(distributionId, day))
  const logs = await Promise.all(logKeys.map(key => store.readLog(key)))
  const daily = countUses(logs.flatMap(usedPasteIds))

  await store.putJson(dailyStatsKey(day), daily)

  const aliases = (await store.getJson(aliasesKey())) ?? {}
  const dailyKeys = await store.listDailyKeys()
  const allDays = await Promise.all(dailyKeys.map(async key => (key === dailyStatsKey(day) ? daily : ((await store.getJson(key)) ?? {}))))

  await store.putJson(totalsKey(), resolveAliases(sumCounts(allDays), aliases))

  const week = await Promise.all(lastDays(day, RANKING_DAYS).map(async current => (current === day ? daily : ((await store.getJson(dailyStatsKey(current))) ?? {}))))
  const top = ranking(resolveAliases(sumCounts(week), aliases))

  const ranked = await Promise.all(top.map(use => withTeam(store, use)))

  await store.putJson(rankingKey(), ranked, { cacheControl: "public", expires: nextRefresh(now) })

  return { day, logFiles: logKeys.length, uses: Object.values(daily).reduce((sum, uses) => sum + uses, 0), ranked: top.length, daysInTotals: dailyKeys.length }
}

async function withTeam(store, use) {
  const record = await store.getJson(teamEntryKey(use.pasteId))

  return record && !record.hidden ? { ...use, team: teamIndexEntry(record) } : use
}
