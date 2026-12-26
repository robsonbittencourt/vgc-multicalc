import { effect, inject, Injectable, untracked } from "@angular/core"
import { patchState } from "@ngrx/signals"
import { localizedTeamName } from "@app/i18n/team-name"
import { uiText, UiTextParams } from "@app/i18n/ui-text"
import { SnackbarService } from "@app/services/snackbar.service"
import { localizedName } from "@data/i18n/localized-names"
import { BoxesChange, BoxesSnapshot, findChange } from "@pages/boxes/boxes-change"
import { BoxesService } from "@features/boxes/boxes.service"
import { CalcStore } from "@store/calc-store"
import { LanguageStore } from "@store/language-store"

const MAX_ENTRIES = 10
const MERGE_INTERVAL = 1000

const MERGEABLE_KINDS: BoxesChange["kind"][] = ["pokemonEdited", "teamRenamed", "boxRenamed"]

const NOTICE_DURATIONS: Partial<Record<BoxesChange["kind"], number>> = { setReleased: 6000, teamDeleted: 10000, boxDeleted: 10000 }

const TEXTS: Record<BoxesChange["kind"], string> = {
  boxDeleted: "{name} was deleted",
  boxCreated: "{name} was created",
  boxRenamed: "{name} was renamed",
  boxesReordered: "Boxes were reordered",
  teamDeleted: "{name} was deleted",
  teamCreated: "{name} was created",
  teamRenamed: "{name} was renamed",
  teamReordered: "{name} was reordered",
  teamsReordered: "Teams were reordered",
  memberAdded: "{name} was added to {destination}",
  memberRemoved: "{name} was removed from {destination}",
  setAdded: "{name} was added to {destination}",
  setReleased: "{name} was released",
  setMoved: "{name} was moved",
  pokemonEdited: "{name} was edited"
}

type HistoryEntry = { before: BoxesSnapshot; after: BoxesSnapshot; key: string; text: string; time: number }

@Injectable()
export class BoxesHistoryService {
  private store = inject(CalcStore)
  private boxes = inject(BoxesService)
  private snackbar = inject(SnackbarService)
  private languageStore = inject(LanguageStore)

  private past: HistoryEntry[] = []
  private future: HistoryEntry[] = []
  private current = untracked(() => this.snapshot())
  private notice?: { dismiss: () => void }

  constructor() {
    effect(() => {
      const snapshot = this.snapshot()

      untracked(() => this.record(snapshot))
    })
  }

  undo() {
    const entry = this.past.pop()

    if (!entry) return

    this.future.push(entry)
    this.restore(entry.before)
    this.snackbar.open(this.text("Undone: {change}", { change: entry.text }))
  }

  redo() {
    const entry = this.future.pop()

    if (!entry) return

    this.past.push(entry)
    this.restore(entry.after)
    this.snackbar.open(this.text("Redone: {change}", { change: entry.text }))
  }

  private snapshot(): BoxesSnapshot {
    return {
      teamsState: this.store.teamsState(),
      customSetsState: this.store.customSetsState(),
      boxesState: this.store.boxesState(),
      activeBox: this.boxes.activeBox(),
      selectedSetId: this.boxes.selectedSetId()
    }
  }

  private record(after: BoxesSnapshot) {
    const before = this.current
    const change = findChange(before, after)

    this.current = after

    if (!change) return

    const key = `${change.kind} ${change.id}`
    const time = Date.now()
    const text = this.describe(change)
    const last = this.past.at(-1)

    this.future = []

    if (last && last.key === key && MERGEABLE_KINDS.includes(change.kind) && time - last.time < MERGE_INTERVAL) {
      last.after = after
      last.text = text
      last.time = time
      return
    }

    this.past = [...this.past, { before, after, key, text, time }].slice(-MAX_ENTRIES)
    this.notice?.dismiss()

    const duration = NOTICE_DURATIONS[change.kind]

    this.notice = duration ? this.snackbar.openWithAction(text, "Undo", () => this.undo(), duration) : undefined
  }

  private describe(change: BoxesChange): string {
    const language = this.languageStore.language()

    if ("box" in change) return this.text(TEXTS[change.kind], { name: this.boxes.boxName(change.box) })

    if ("pokemon" in change) {
      const destination = "team" in change ? localizedTeamName(change.team, language) : this.boxes.boxNameOf(change.id)

      return this.text(TEXTS[change.kind], { name: localizedName("pokemon", change.pokemon, language), destination })
    }

    return this.text(TEXTS[change.kind], { name: "team" in change ? localizedTeamName(change.team, language) : "" })
  }

  private text(text: string, params: UiTextParams): string {
    return uiText(text, this.languageStore.language(), params)
  }

  private restore(snapshot: BoxesSnapshot) {
    const { teamsState, customSetsState, boxesState, activeBox, selectedSetId } = snapshot

    if (selectedSetId !== this.boxes.selectedSetId()) this.store.clearActiveSet()

    patchState(this.store, () => ({ teamsState, customSetsState, boxesState }))
    this.store.openBox(activeBox)
    this.boxes.selectedSetId.set(selectedSetId)
    this.current = snapshot
  }
}
