import { CdkScrollable } from "@angular/cdk/scrolling"
import { NgTemplateOutlet } from "@angular/common"
import { Component, computed, inject, signal } from "@angular/core"
import { FormsModule, ReactiveFormsModule } from "@angular/forms"
import { MatButton } from "@angular/material/button"
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from "@angular/material/dialog"
import { SegmentedControlComponent, SegmentedOption } from "@shared/segmented-control/segmented-control.component"
import { unknownPokemonList } from "@store/paste/paste-from-text"
import { InvalidNamesError, invalidNamesText } from "@store/user-data/import-name-validation"
import { InvalidSpsError, UnknownPokemonError } from "@store/user-data/pokepaste-import"
import { PokePasteParserService } from "@store/user-data/poke-paste-parser.service"
import { TEAM_IMAGE_READER, TeamImageImportService } from "@features/team-image/team-image-import.service"
import { postLink, PostLink } from "@features/team-image/post-images"
import { TeamImagePanelComponent } from "@features/team-image/team-image-panel/team-image-panel.component"
import { CloseTableButtonComponent } from "@shared/close-table-button/close-table-button.component"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { LanguageStore } from "@store/language-store"
import { translateTo } from "@app/i18n/ui-text"
import { WorkerTeamImageReader } from "@ocr"

const PASTE_EXAMPLE = `https://pokepast.es/...
https://vrpastes.com/...
https://vgcmulticalc.com/paste/...

Charizard @ Charizardite Y
Ability: Blaze
EVs: 6 HP / 16 Def / 30 SpA / 14 Spe
Modest Nature
- Heat Wave
- Weather Ball
- Solar Beam
- Protect`

type ImportMode = "paste" | "replica"

const POST_IN_PASTE = "Paste X post links in Replica Team"

@Component({
  selector: "app-import-modal",
  templateUrl: "./import-modal.component.html",
  host: { "(document:paste)": "paste($event)", "(document:dragover)": "allowImageDrop($event)", "(document:drop)": "dropImages($event)" },
  styleUrls: ["./import-modal.component.scss"],
  imports: [
    MatDialogTitle,
    CdkScrollable,
    MatDialogContent,
    ReactiveFormsModule,
    FormsModule,
    MatDialogActions,
    MatButton,
    MatDialogClose,
    SegmentedControlComponent,
    TranslatePipe,
    NgTemplateOutlet,
    TeamImagePanelComponent,
    CloseTableButtonComponent
  ],
  providers: [TeamImageImportService, { provide: TEAM_IMAGE_READER, useClass: WorkerTeamImageReader }]
})
export class ImportModalComponent {
  data = inject(MAT_DIALOG_DATA)
  private dialogRef = inject(MatDialogRef<ImportModalComponent>)
  private pokePasteService = inject(PokePasteParserService)
  private languageStore = inject(LanguageStore)

  readonly teamImage = inject(TeamImageImportService)
  readonly isFullScreen = !inject(DeviceDetectorService).isDesktop()
  readonly isSideBySide = this.data.acceptsImage && !this.isFullScreen
  readonly pasteExample = PASTE_EXAMPLE

  private pasteContent = signal("")
  private replicaContent = signal("")
  private readonly readContent = this.isFullScreen ? this.replicaContent : this.pasteContent
  private filledText = ""
  placeholder: string
  useSpsMode = true

  readonly pointsModeOptions: SegmentedOption<boolean>[] = [
    { value: true, label: "SP", dataCy: "import-points-mode-sp" },
    { value: false, label: "EV", dataCy: "import-points-mode-ev" }
  ]
  errorMessage = signal("")

  readonly modeOptions: SegmentedOption<ImportMode>[] = [
    { value: "paste", label: "Paste", dataCy: "import-mode-paste" },
    { value: "replica", label: "Replica Team", dataCy: "import-mode-replica" }
  ]
  readonly mode = signal<ImportMode>("paste")
  readonly content = computed(() => this.activeContent()())

  constructor() {
    this.placeholder = this.data.placeholder
  }

  paste(event: ClipboardEvent) {
    if (!this.isSideBySide || isInside(event.target, "textarea, [contenteditable]") || this.teamImage.reading()) return

    const images = [...(event.clipboardData?.files ?? [])].filter(file => file.type.startsWith("image/"))
    const text = event.clipboardData?.getData("text") ?? ""
    const link = postLink(text)

    if (images.length > 0) {
      this.readImages(images)
    } else if (link) {
      this.readPost(link)
    } else if (text) {
      this.changeContent(text)
    } else {
      return
    }

    event.preventDefault()
  }

  async readImages(images: File[]) {
    this.showReplica()
    this.fill(await this.teamImage.read(images))
  }

  private showReplica() {
    if (this.isFullScreen) this.showMode("replica")
  }

  showMode(mode: ImportMode) {
    this.errorMessage.set("")
    this.mode.set(mode)
  }

  changeContent(text: string) {
    this.errorMessage.set("")
    this.activeContent().set(text)
  }

  private activeContent() {
    return this.mode() === "replica" ? this.replicaContent : this.pasteContent
  }

  async readPost(link: PostLink) {
    this.showReplica()
    this.fill(await this.teamImage.readPost(link))
  }

  private fill(text: string | null) {
    const readText = this.teamImage.text()
    const wasRefused = text === null && !readText && this.readContent() === this.filledText

    if (text === null && !wasRefused) return

    this.errorMessage.set("")
    this.filledText = readText
    this.readContent.set(readText)

    if (text && !this.isFullScreen) this.useSpsMode = true
  }

  allowImageDrop(event: DragEvent) {
    if (!this.isSideBySide || !event.dataTransfer?.types.includes("Files")) return

    event.preventDefault()
    this.teamImage.prepare()
  }

  dropImages(event: DragEvent) {
    const files = [...(event.dataTransfer?.files ?? [])]

    if (!this.isSideBySide || files.length === 0) return

    event.preventDefault()

    if (!isInside(event.target, "textarea")) this.readImages(files)
  }

  chooseImages(input: HTMLInputElement) {
    const images = [...(input.files ?? [])]
    input.value = ""

    this.readImages(images)
  }

  async import() {
    this.errorMessage.set("")

    if (this.data.acceptsImage && postLink(this.content())) {
      this.errorMessage.set(POST_IN_PASTE)

      return
    }

    const useSpsMode = this.mode() === "replica" || this.useSpsMode

    try {
      const { name, pokemon } = await this.pokePasteService.parseTeam(this.content(), useSpsMode)
      this.dialogRef.close({ name, pokemon, useSpsMode })
    } catch (error) {
      if (error instanceof InvalidSpsError) {
        this.errorMessage.set("Invalid SPs")
      } else if (error instanceof UnknownPokemonError) {
        this.errorMessage.set(unknownPokemonList(error, translateTo(this.languageStore.language())))
      } else if (error instanceof InvalidNamesError) {
        this.errorMessage.set(invalidNamesText(error.invalid, translateTo(this.languageStore.language())))
      } else {
        this.errorMessage.set("Could not import the Pokémon")
      }
    }
  }
}

function isInside(target: EventTarget | null, selector: string): boolean {
  return target instanceof HTMLElement && target.closest(selector) !== null
}
