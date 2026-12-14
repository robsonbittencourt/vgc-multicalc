import { DOCUMENT } from "@angular/common"
import { inject, Injectable } from "@angular/core"
import { Ability, Move, MoveSet, Pokemon, withOrbStatus } from "@multicalc/model"
import { PasteService } from "@app/services/paste.service"
import { isProtectedPasteStub } from "@store/paste/paste-crypto"
import { canonicalNames, InvalidNamesError, invalidNames } from "@store/user-data/import-name-validation"
import { adjustName, buildBoosts, parsePokepasteText, withDefaults } from "@store/user-data/pokepaste-import"

const OWN_PASTE_HOST = "vgcmulticalc.com"
const OWN_PASTE_PATH = /^\/paste\/([^/]+)\/?$/

export class PasteNotFoundError extends Error {
  constructor() {
    super("Paste not found")
    this.name = "PasteNotFoundError"
  }
}

export class ProtectedPasteError extends Error {
  constructor() {
    super("Paste has a password")
    this.name = "ProtectedPasteError"
  }
}

@Injectable({
  providedIn: "root"
})
export class PokePasteParserService {
  private document = inject(DOCUMENT)
  private pasteService = inject(PasteService)

  async parse(input: string, useSpsMode = true): Promise<Pokemon[]> {
    const { pokemon } = await this.parseTeam(input, useSpsMode)

    return pokemon
  }

  async parseTeam(input: string, useSpsMode = true): Promise<{ name: string; pokemon: Pokemon[] }> {
    if (!input.startsWith("http")) return parsePokepasteText(input, useSpsMode)

    const ownPasteId = this.ownPasteId(input)

    if (ownPasteId) return await this.parseFromOwnPaste(ownPasteId)
    if (input.includes("vrpastes.com")) return await this.parseFromVrPaste(input, useSpsMode)

    return await this.parseFromPokePaste(input, useSpsMode)
  }

  private ownPasteId(link: string): string | null {
    const url = parseUrl(link)

    if (!url) return null

    const isOwnHost = url.host === this.document.location.host || url.hostname.endsWith(OWN_PASTE_HOST)

    return isOwnHost ? (url.pathname.match(OWN_PASTE_PATH)?.[1] ?? null) : null
  }

  private async parseFromOwnPaste(id: string): Promise<{ name: string; pokemon: Pokemon[] }> {
    const paste = await this.pasteService.get(id)

    if (!paste) throw new PasteNotFoundError()
    if (isProtectedPasteStub(paste)) throw new ProtectedPasteError()

    const { pokemon } = await parsePokepasteText(paste.showdown, paste.useSpsMode)

    return { name: paste.name ?? "", pokemon }
  }

  private async parseFromPokePaste(pokePasteLink: string, useSpsMode: boolean): Promise<{ name: string; pokemon: Pokemon[] }> {
    const res = await fetch(`${pokePasteLink}/json`)
    const data = await res.json()
    const parsed = await parsePokepasteText(data.paste, useSpsMode)

    return { name: data.title || parsed.name, pokemon: parsed.pokemon }
  }

  private async parseFromVrPaste(vrPasteLink: string, useSpsMode: boolean): Promise<{ name: string; pokemon: Pokemon[] }> {
    const id = vrPasteLink.split("/").pop()
    const res = await fetch(`https://vrpaste-backend.vercel.app/api/paste/${id}?lang=english`)
    const data = await res.json()
    const invalid = data.teams.flatMap((poke: any) => invalidNames(poke.species, adjustName(poke.species), poke))

    if (invalid.length > 0) throw new InvalidNamesError(invalid)

    const pokemon = data.teams.map((parsed: any) => {
      const { name, fields: poke } = canonicalNames(adjustName(parsed.species), parsed)
      const ivs = { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }
      const { ability, nature, item, teraType, sps } = withDefaults(name, poke, useSpsMode)
      const moveSet = new MoveSet(new Move(poke.moves[0] ?? ""), new Move(poke.moves[1] ?? ""), new Move(poke.moves[2] ?? ""), new Move(poke.moves[3] ?? ""))
      const boosts = buildBoosts(name)

      return withOrbStatus(new Pokemon(name, { ability: new Ability(ability, false), nature, item, teraType, sps, moveSet, boosts, ivs }))
    })

    return { name: data.title || "", pokemon }
  }
}

function parseUrl(link: string): URL | null {
  try {
    return new URL(link)
  } catch {
    return null
  }
}
