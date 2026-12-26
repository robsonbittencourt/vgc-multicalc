import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { format, resolveConfig } from "prettier"
import typescript from "typescript"

const sourceFile = fileURLToPath(new URL("../src/domain/multicalc/community-teams/community-team-list.ts", import.meta.url))
const outputFile = fileURLToPath(new URL("../infra/modules/pastes/lambda/team-list.mjs", import.meta.url))

const { outputText } = typescript.transpileModule(readFileSync(sourceFile, "utf8"), { compilerOptions: { target: typescript.ScriptTarget.ES2022, module: typescript.ModuleKind.ES2022, verbatimModuleSyntax: true } })
const output = await format(outputText, { ...(await resolveConfig(outputFile)), filepath: outputFile })

if (!process.argv.includes("--check")) {
  writeFileSync(outputFile, output)
  console.log(`Team list code written to ${outputFile}`)
} else if (readFileSync(outputFile, "utf8") !== output) {
  console.error("The team list code of the Lambda is outdated. Run npm run team-list.")
  process.exit(1)
}
