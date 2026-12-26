const PARTS = { items: "item", moves: "golpes", nature: "nature", sps: "SPs" }
const MAX_TOURNAMENTS = 8
const MAX_SETS = 12
const MAX_NOTES = 20

const escape = value => `${value}`.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const plural = (count, one, many) => `${count.toLocaleString("pt-BR")} ${count === 1 ? one : many}`
const decimal = value => value.toFixed(1).replace(".", ",")
const day = date => date.split("-").reverse().join("/")

export function dailyEmail({ environment, regulation, result, error, collection, logGroup }) {
  const sources = collection?.sources ?? []
  const added = sources.reduce((sum, source) => sum + source.added, 0)
  const problems = problemsOf({ result, collection })

  return {
    subject: `${prefix(environment)}${subjectOf({ regulation, result, error, added })}${problems.length ? `, ${plural(problems.length, "problema", "problemas")}` : ""}`,
    ...render([
      ...(error ? [{ title: "Erro no meta", lines: [error.message, "O meta não foi atualizado. A última versão boa continua valendo, e a próxima tentativa é amanhã.", `Log: ${logGroup}`] }] : []),
      { title: "Problemas", lines: problems },
      { title: "Times", lines: collection ? teamLines(sources) : [] },
      { title: "Observações", lines: limited(sources.flatMap(labelled("notes")), MAX_NOTES) },
      ...(result ? metaSections(result) : []),
      tournamentsSection(sources.flatMap(({ tournaments }) => tournaments ?? []))
    ])
  }
}

export function problemsOf({ result, collection }) {
  return [...(collection ? collection.sources.flatMap(labelled("problems")) : ["A busca de times de hoje não terminou. Ela roda de novo amanhã."]), ...(result?.warnings ?? [])]
}

function subjectOf({ regulation, result, error, added }) {
  const teams = plural(added, "time novo", "times novos")

  if (error) return `Meta ${regulation} FALHOU`

  return result.metaPublished ? `Meta ${regulation} atualizado, ${teams}` : `Teams: ${teams}`
}

function teamLines(sources) {
  const lines = sources
    .map(({ label, added, updated, hidden, postponed }) => {
      const counts = [
        ...(added ? [plural(added, "novo", "novos")] : []),
        ...(updated ? [plural(updated, "atualizado", "atualizados")] : []),
        ...(hidden ? [plural(hidden, "escondido", "escondidos")] : []),
        ...(postponed ? [`${postponed} para amanhã`] : [])
      ]

      return counts.length ? `${label}: ${counts.join(", ")}` : null
    })
    .filter(Boolean)

  return lines.length ? lines : ["Nada novo."]
}

function labelled(field) {
  return source => source[field].map(message => `${source.label}: ${message}`)
}

function metaSections({ regulation, metaPublished, nextUpdate, tournaments, counted, showdown, changes }) {
  if (!metaPublished) return [{ title: "Meta", lines: [`Próxima atualização: ${day(nextUpdate)}`] }]

  return [
    {
      title: "Meta",
      lines: [
        `${plural(counted, "time contado", "times contados")}${changes.countedBefore ? ` (antes: ${changes.countedBefore.toLocaleString("pt-BR")})` : ""}, de ${plural(tournaments, "torneio", "torneios")} do Limitless e das outras fontes`,
        `Showdown: ${showdown ?? `ainda sem dados da ${regulation}`}`,
        `Próxima atualização: ${day(nextUpdate)}`
      ]
    },
    { title: "Top 10", lines: changes.top.map(topLine) },
    ...(changes.first ? [{ title: "Mudanças", lines: ["Primeira geração, sem versão anterior para comparar."] }] : changeSections(changes))
  ]
}

function tournamentsSection(tournaments) {
  return {
    title: "Torneios novos do Limitless",
    lines: limited(
      tournaments.map(({ name, players }) => `${name} (${players} jogadores)`),
      MAX_TOURNAMENTS
    )
  }
}

function changeSections({ previousDay, enteredMeta, leftMeta, enteredList, leftList, movers, sets }) {
  const sections = [
    { title: "Grupo Meta (top 50)", lines: [...entries("Entram", enteredMeta), ...entries("Saem", leftMeta)] },
    { title: "Lista de uso (125)", lines: [...entries("Entram", enteredList), ...entries("Saem", leftList)] },
    { title: "Maiores mudanças de posição no top 50", lines: movers.map(({ name, position, before }) => `${name}: ${before}º → ${position}º`) },
    {
      title: "Sets padrão alterados no top 50",
      lines: limited(
        sets.map(({ name, parts }) => `${name}: ${parts.map(part => PARTS[part]).join(", ")}`),
        MAX_SETS
      )
    }
  ].filter(({ lines }) => lines.length)

  return sections.length ? sections : [{ title: "Mudanças", lines: [`Nenhuma desde a versão de ${day(previousDay)}.`] }]
}

function topLine({ name, position, before, percentage, percentageBefore }) {
  const difference = percentageBefore === null ? 0 : Number((percentage - percentageBefore).toFixed(1))
  const notes = [...(difference ? [`${difference > 0 ? "+" : "−"}${decimal(Math.abs(difference))}`] : []), ...(before && before !== position ? [`era ${before}º`] : [])]

  return `${position}º ${name}: ${decimal(percentage)}%${notes.length ? ` (${notes.join(", ")})` : ""}`
}

function entries(label, names) {
  return names.length ? [`${label}: ${names.join(", ")}`] : []
}

function limited(lines, size) {
  return lines.length > size ? [...lines.slice(0, size), `e mais ${lines.length - size}`] : lines
}

function prefix(environment) {
  return environment === "prod" ? "" : `[${environment}] `
}

function render(sections) {
  const filled = sections.filter(({ lines }) => lines.length)

  return {
    text: filled.map(({ title, lines }) => `${title}\n${lines.map(line => `- ${line}`).join("\n")}`).join("\n\n"),
    html: `<div style="font:15px/1.5 sans-serif">${filled.map(({ title, lines }) => `<p style="margin:16px 0 4px"><b>${escape(title)}</b></p><ul style="margin:0;padding-left:20px">${lines.map(line => `<li>${escape(line)}</li>`).join("")}</ul>`).join("")}</div>`
  }
}
