const PARTS = { items: "item", moves: "golpes", nature: "nature", sps: "SPs" }
const MAX_TOURNAMENTS = 8
const MAX_SETS = 12

const escape = value => `${value}`.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const plural = (count, one, many) => `${count.toLocaleString("pt-BR")} ${count === 1 ? one : many}`
const decimal = value => value.toFixed(1).replace(".", ",")
const day = date => date.split("-").reverse().join("/")

export function successEmail(options) {
  return options.result.metaPublished ? metaEmail(options) : teamsEmail(options)
}

function metaEmail({ environment, result }) {
  const { regulation, newTournaments, counted, changes, warnings, showdown, nextUpdate } = result
  const sections = [
    {
      title: "Dados",
      lines: [
        tournamentsLine(result),
        `${plural(counted, "time contado", "times contados")}${changes.countedBefore ? ` (antes: ${changes.countedBefore.toLocaleString("pt-BR")})` : ""}`,
        ...publishedLines(result),
        `Showdown: ${showdown ?? `ainda sem dados da ${regulation}`}`,
        `Próxima atualização do meta: ${day(nextUpdate)}`
      ]
    },
    { title: "Avisos", lines: warnings },
    { title: "Top 10", lines: changes.top.map(topLine) },
    ...(changes.first ? [{ title: "Mudanças", lines: ["Primeira geração, sem versão anterior para comparar."] }] : changeSections(changes)),
    tournamentsSection(newTournaments)
  ]

  return {
    subject: `${prefix(environment)}Meta ${regulation} atualizado: ${plural(newTournaments.length, "torneio novo", "torneios novos")}${warningsSuffix(warnings)}`,
    ...render(sections)
  }
}

function teamsEmail({ environment, result }) {
  const { regulation, newTournaments, published, warnings, nextUpdate } = result

  return {
    subject: `${prefix(environment)}Teams ${regulation}: ${plural(published?.teams ?? 0, "time novo", "times novos")}${warningsSuffix(warnings)}`,
    ...render([{ title: "Dados", lines: [tournamentsLine(result), ...publishedLines(result), `Hoje não é dia de atualizar o meta. Próxima atualização: ${day(nextUpdate)}`] }, { title: "Avisos", lines: warnings }, tournamentsSection(newTournaments)])
  }
}

function tournamentsLine({ newTournaments, tournaments }) {
  return `${plural(newTournaments.length, "torneio novo", "torneios novos")} do Limitless (${tournaments} no total)`
}

function publishedLines({ published }) {
  return published?.teams ? [`${plural(published.teams, "time novo", "times novos")} na página Teams, de ${plural(published.tournaments, "torneio", "torneios")}`] : []
}

function tournamentsSection(tournaments) {
  return {
    title: "Torneios novos",
    lines: limited(
      tournaments.map(({ name, players }) => `${name} (${players} jogadores)`),
      MAX_TOURNAMENTS
    )
  }
}

function warningsSuffix(warnings) {
  return warnings.length ? `, ${plural(warnings.length, "aviso", "avisos")}` : ""
}

export function failureEmail({ environment, regulation, error, logGroup }) {
  return {
    subject: `${prefix(environment)}Meta ${regulation} FALHOU`,
    ...render([
      { title: "Erro", lines: [error.message] },
      { title: "Efeito", lines: ["O meta não foi atualizado. A última versão boa continua valendo, e a próxima tentativa é na geração de amanhã."] },
      { title: "Log", lines: [logGroup] }
    ])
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
