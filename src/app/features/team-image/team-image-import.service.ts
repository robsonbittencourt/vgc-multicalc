import { DestroyRef, inject, Injectable, InjectionToken, signal } from "@angular/core"
import { translateTo } from "@app/i18n/ui-text"
import { LanguageStore } from "@store/language-store"
import { teamImageErrorMessage } from "@features/team-image/team-image-message"
import { postImages, PostLink } from "@features/team-image/post-images"
import { addTabs, TabImage, TeamImageReader, TeamTab, TeamTabs } from "@ocr"

const NOT_A_REPLICA_TEAM = "This is not a screenshot or an X post link."

export const TEAM_IMAGE_READER = new InjectionToken<TeamImageReader>("TEAM_IMAGE_READER")

@Injectable()
export class TeamImageImportService {
  private languageStore = inject(LanguageStore)
  private reader = inject(TEAM_IMAGE_READER)

  readonly tabs = signal<TeamTabs<TabImage>>({ moves: null, stats: null })
  readonly reading = signal(false)
  readonly readingTabs = signal<TeamTab[]>([])
  readonly error = signal("")
  readonly text = signal("")

  private isComplete = false
  private hasRefusedStats = false

  constructor() {
    inject(DestroyRef).onDestroy(() => this.reader.close())
  }

  prepare() {
    this.reader.prepare()
  }

  refuseText() {
    this.error.set(translateTo(this.languageStore.language())(NOT_A_REPLICA_TEAM))
  }

  async read(files: File[]): Promise<string | null> {
    if (files.length === 0) return null

    return this.readFound(() => this.reader.findTabImages(files))
  }

  async readPost(link: PostLink): Promise<string | null> {
    this.prepare()

    return this.readFound(async () => this.reader.findTabImages(await postImages(link), true))
  }

  private async readFound(find: () => Promise<TeamTabs<TabImage>>): Promise<string | null> {
    if (this.reading()) return null

    const language = this.languageStore.language()

    this.error.set("")
    this.reading.set(true)

    try {
      const found = await find()
      const tabs = addTabs(this.tabs(), found, this.isComplete)
      const canSkipStats = found.stats === null && this.hasRefusedStats

      if (found.moves || this.isComplete) this.text.set("")

      this.isComplete = false
      this.hasRefusedStats = tabs.moves !== null && tabs.stats !== null
      this.tabs.set(tabs)
      this.readingTabs.set((["moves", "stats"] as const).filter(tab => found[tab]))

      const { text, stats } = await this.reader.readTabImages(canSkipStats ? withOptionalStats(tabs) : tabs, language)

      if (stats !== tabs.stats) this.tabs.set({ ...tabs, stats })

      this.isComplete = stats !== null
      this.hasRefusedStats = false
      this.text.set(text)

      return text
    } catch (error) {
      this.error.set(teamImageErrorMessage(error, translateTo(language)))

      return null
    } finally {
      this.reading.set(false)
      this.readingTabs.set([])
    }
  }
}

function withOptionalStats({ moves, stats }: TeamTabs<TabImage>): TeamTabs<TabImage> {
  return { moves, stats: stats && { ...stats, isOptional: true } }
}
