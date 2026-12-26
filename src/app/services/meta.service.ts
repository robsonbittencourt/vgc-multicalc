import { isPlatformBrowser } from "@angular/common"
import { computed, inject, Injectable, PLATFORM_ID, signal } from "@angular/core"
import { CURRENT_TEAM_REGULATION } from "@data/community-teams/current-team-regulation"
import { applyMeta, currentMeta, Meta, parseMeta } from "@data/meta"
import { currentMovesets } from "@data/moveset-data"
import { getPokemonMoveset } from "@data/pokemon-moveset"

const META_URL = `/api/meta/${CURRENT_TEAM_REGULATION.toLowerCase()}.json`

@Injectable({ providedIn: "root" })
export class MetaService {
  private platformId = inject(PLATFORM_ID)
  private published = signal<Meta>(currentMeta())

  readonly meta = this.published.asReadonly()
  readonly movesets = computed(() => {
    this.meta()

    return currentMovesets()
  })

  pokemonMoveset(name: string) {
    this.meta()

    return getPokemonMoveset(name)
  }

  async load() {
    if (!isPlatformBrowser(this.platformId)) return

    const meta = await this.fetchMeta()

    if (meta?.regulation !== CURRENT_TEAM_REGULATION) return

    applyMeta(meta)
    this.published.set(meta)
  }

  private async fetchMeta(): Promise<Meta | null> {
    try {
      const response = await fetch(META_URL)

      return response.ok ? parseMeta(await response.json()) : null
    } catch {
      return null
    }
  }
}
