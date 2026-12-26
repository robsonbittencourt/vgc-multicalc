import { toId } from "./names.mjs"
import { sorted } from "./tally.mjs"
import { usageRanking } from "./usage.mjs"
import { teamCategory } from "./weights.mjs"

const STATS = ["hp", "atk", "def", "spa", "spd", "spe"]
const CATEGORIES = { major: "Majors", vrChallenge: "VR Challenge", limitlessLarge: "Limitless 128+", limitless: "Limitless 32 a 127", limitlessSmall: "Limitless até 31", community: "Times soltos" }
const SPREAD_SOURCES = { teams: "nossos times", ladder: "ladder", showdown: "Showdown", current: "mantido o atual" }

const escape = value => `${value}`.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const percent = value => (value === undefined ? "–" : `${value.toFixed(1).replace(".", ",")}%`)
const spread = sps => STATS.map(stat => sps[stat]).join("/")
const row = (cells, tag = "td") => `<tr>${cells.map(cell => `<${tag}>${cell}</${tag}>`).join("")}</tr>`
const table = (head, rows) => `<table><thead>${row(head, "th")}</thead><tbody>${rows.join("")}</tbody></table>`

function topShares(counts, uses, limit) {
  return sorted(counts)
    .slice(0, limit)
    .map(([name, weight]) => `${escape(name)} ${percent((weight * 100) / uses)}`)
    .join(" · ")
}

function setText(set) {
  return `${escape(set.items[0] ?? "sem item")} · ${escape(set.ability)} · ${escape(set.nature)} · ${spread(set.sps)}<br>${set.moves.map(escape).join(", ")}`
}

function natureEffect(nature, gameData) {
  const { plus, minus } = gameData.natures[toId(nature)]

  if (plus === minus) return "nature neutra"
  if (plus === "spe") return "nature +Spe"
  if (minus === "spe") return "nature −Spe"

  return "nature neutra"
}

function speedText(statistics, gameData) {
  return statistics.map(({ type, speed, percentage, nature, speedSp }) => (type === "scarf" ? `Scarf ${speed}: ${percentage}%` : `${speed}: ${percentage}% (${speedSp} SPs, ${natureEffect(nature, gameData)})`)).join(" · ") || "sem faixa acima de 10%"
}

export function renderReport({ meta, details, teams, ladder, showdown, gameData, limitless, unknown, today }) {
  const { ranking, tally, evidence, weighted } = details
  const current = gameData.current.usage
  const usageOf = selected => new Map(usageRanking(selected).map(({ name, percentage }) => [name, percentage]))
  const fromLimitless = usageOf(weighted.filter(({ source }) => source === "limitless"))
  const fromVr = usageOf(weighted.filter(({ category }) => category === "vrChallenge" || category === "major"))
  const fromCommunity = usageOf(weighted.filter(({ category }) => category === "community"))
  const percentages = new Map(ranking.map(({ name, percentage, uses }) => [name, { percentage, uses }]))
  const groups = meta.usage.map((name, index) => (index < 50 ? "Meta" : "Low usage"))

  const sourceRows = Object.entries(CATEGORIES).map(([category, label]) => {
    const all = teams.filter(team => teamCategory(team) === category)
    const counted = weighted.filter(team => team.category === category)

    return row([label, all.length, counted.length, percent((counted.reduce((sum, { weight }) => sum + weight, 0) * 100) / weighted.reduce((sum, { weight }) => sum + weight, 0))])
  })

  const usageRows = meta.usage.map((name, index) => {
    const before = current.indexOf(name) + 1
    const { percentage, uses } = percentages.get(name)
    const ladderPosition = ladder.ranking.indexOf(toId(tally.get(name).base)) + 1

    return row([
      index + 1,
      `<a href="#${toId(name)}">${escape(name)}</a>`,
      groups[index],
      percent(percentage),
      uses,
      percent(fromLimitless.get(name)),
      percent(fromVr.get(name)),
      percent(fromCommunity.get(name)),
      ladderPosition || "–",
      before || "novo"
    ])
  })

  const setBlocks = meta.usage
    .filter(name => meta.sets[name])
    .map(name => {
      const pokemon = tally.get(name)
      const { combinationShare, spreadSource, spreadCount, speedSets } = evidence[name]
      const source =
        spreadSource === "teams"
          ? `${SPREAD_SOURCES.teams}, ${spreadCount}x`
          : spreadSource === "ladder"
            ? `${SPREAD_SOURCES.ladder}, ${percent(spreadCount)}`
            : spreadSource === "showdown"
              ? `${SPREAD_SOURCES.showdown}, ${spreadCount}x`
              : SPREAD_SOURCES.current

      return `<section id="${toId(name)}"><h3>${escape(name)}</h3>${table(
        ["", ""],
        [
          row(["Set novo", setText(meta.sets[name])]),
          row(["Set atual", setText(gameData.current.sets[name])]),
          row(["Base do set", `${pokemon.uses} usos; combinação de golpes em ${percent(combinationShare)} dos sets com o item; SPs: ${source}`]),
          row(["Itens", topShares(pokemon.items, pokemon.weight, 6)]),
          row(["Golpes", topShares(pokemon.moves, pokemon.weight, 8)]),
          row(["Natures", topShares(pokemon.natures, pokemon.weight, 4)]),
          row(["Speed", `${speedText(meta.speed[name].statistics, gameData)}<br>${speedSets} sets nossos com SPs`])
        ]
      )}</section>`
    })

  const leaving = current.filter(name => !meta.usage.includes(name))
  const entering = meta.usage.filter(name => !current.includes(name))
  const unknownText = Object.entries(unknown).map(([kind, names]) => {
    const entries = Object.entries(names).sort(([, first], [, second]) => second - first)

    return row([
      kind,
      entries.reduce((sum, [, count]) => sum + count, 0),
      entries
        .slice(0, 12)
        .map(([name, count]) => `${escape(name)} (${count})`)
        .join(", ")
    ])
  })

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Meta ${meta.regulation}</title><style>
body{font:15px/1.45 system-ui,sans-serif;margin:24px;color:#1b1b1f;background:#fff}table{border-collapse:collapse;margin:8px 0 24px}th,td{border:1px solid #ccc;padding:4px 10px;text-align:left;vertical-align:top}th{background:#23324a;color:#fff;position:sticky;top:0}section thead{display:none}section td:first-child{font-weight:600;white-space:nowrap}
</style></head><body><h1>Meta ${meta.regulation} em ${today}</h1>
<p>${limitless.tournaments} torneios do Limitless. ${teams.length} times lidos, ${weighted.length} contados. ${showdown ? `Showdown de ${showdown.month}.` : `O Showdown ainda não tem dados da ${meta.regulation}.`}</p>
<h2>Fontes</h2>${table(["Fonte", "Times", "Contados", "Peso no resultado"], sourceRows)}
<h2>O que muda na lista de ${current.length}</h2><p><b>Entram (${entering.length}):</b> ${entering.map(escape).join(", ")}</p><p><b>Saem (${leaving.length}):</b> ${leaving.map(escape).join(", ")}</p>
<h2>Uso</h2>${table(["#", "Pokémon", "Grupo", "Uso", "Usos", "Limitless", "VR e majors", "Times soltos", "Ladder (espécie)", "Posição atual"], usageRows)}
<h2>Sets e speed</h2><p>SPs na ordem HP/Atk/Def/SpA/SpD/Spe. A nature da speed é o efeito na Speed: "neutra" soma todas que não a alteram, como Adamant e Careful. Percentuais de itens, golpes e natures são sobre os usos da forma.</p>${setBlocks.join("")}
<h2>Fora do cálculo</h2><p>Torneios recentes ainda não baixados: ${limitless.skipped.notDownloaded}. Sem listas: ${limitless.skipped.withoutLists}. De outra regulação: ${limitless.skipped.otherRegulation.map(({ name, regulation, teams: count }) => `${escape(name)} (${regulation ?? "não identificada"}, ${count} times)`).join("; ") || "nenhum"}.</p>
<h2>Nomes não reconhecidos</h2>${table(["Tipo", "Ocorrências", "Mais comuns"], unknownText)}</body></html>`
}
