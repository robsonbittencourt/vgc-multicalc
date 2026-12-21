import { decodePDFRawStream, PDFDocument, PDFRawStream } from "pdf-lib"

export class TeamListPdf {
  constructor(private fileName: string) {}

  contains(...texts: string[]): TeamListPdf {
    this.printedTexts().should(printed => {
      expect(printed).to.include.members(texts)
    })
    return this
  }

  doesNotContain(...texts: string[]): TeamListPdf {
    this.printedTexts().should(printed => {
      texts.forEach(text => expect(printed).not.to.include(text))
    })
    return this
  }

  private printedTexts(): Cypress.Chainable<string[]> {
    return cy
      .readFile(`${Cypress.config("downloadsFolder")}/${this.fileName}`, "base64", { timeout: 15000 })
      .then(base64 => PDFDocument.load(base64).then(document => document.context.enumerateIndirectObjects().flatMap(([, object]) => textsOf(object))))
  }
}

function textsOf(object: unknown): string[] {
  if (!(object instanceof PDFRawStream)) return []

  const content = decodedContent(object)

  return [...content.matchAll(/<([0-9A-Fa-f]+)>\s*Tj/g)].map(match => hexToText(match[1]))
}

function decodedContent(stream: PDFRawStream): string {
  try {
    return new TextDecoder("latin1").decode(decodePDFRawStream(stream).decode())
  } catch {
    return ""
  }
}

function hexToText(hex: string): string {
  return hex
    .match(/../g)!
    .map(byte => String.fromCharCode(parseInt(byte, 16)))
    .join("")
}
