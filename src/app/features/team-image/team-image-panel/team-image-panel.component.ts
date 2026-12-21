import { DOCUMENT } from "@angular/common"
import { booleanAttribute, Component, inject, input, output } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { MatDialog } from "@angular/material/dialog"
import { MatProgressSpinner } from "@angular/material/progress-spinner"
import { ImageViewerComponent } from "@features/team-image/image-viewer/image-viewer.component"
import { TeamImageImportService } from "@features/team-image/team-image-import.service"
import { postLink, PostLink } from "@features/team-image/post-images"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { BackNavigationService } from "@app/services/back-navigation.service"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { TeamTab } from "@ocr"

@Component({
  selector: "app-team-image-panel",
  templateUrl: "./team-image-panel.component.html",
  styleUrl: "./team-image-panel.component.scss",
  imports: [MatButton, MatProgressSpinner, TranslatePipe],
  host: { "[class.compact]": "compact()" }
})
export class TeamImagePanelComponent {
  compact = input(false, { transform: booleanAttribute })
  imagesChosen = output<HTMLInputElement>()
  imagesPasted = output<File[]>()
  postPasted = output<PostLink>()

  teamImage = inject(TeamImageImportService)
  private dialog = inject(MatDialog)
  private isDesktop = inject(DeviceDetectorService).isDesktop()
  private backNavigation = inject(BackNavigationService)

  readonly pasteShortcut = /Mac/.test(inject(DOCUMENT).defaultView?.navigator.userAgent ?? "") ? "⌘V" : "Ctrl+V"

  readonly slots: { tab: TeamTab; label: string; example: string; note?: string }[] = [
    { tab: "moves", label: "Moves & More", example: "assets/media/import/example-moves.webp" },
    { tab: "stats", label: "Stats (Optional)", example: "assets/media/import/example-stats.webp", note: "Without this tab, the team comes without SPs and nature" }
  ]

  isLoading(tab: TeamTab): boolean {
    const readingTabs = this.teamImage.readingTabs()

    return this.teamImage.reading() && (readingTabs.length === 0 || readingTabs.includes(tab))
  }

  view(image: string) {
    const dialogRef = this.dialog.open(ImageViewerComponent, {
      data: image,
      width: "100vw",
      maxWidth: "100vw",
      height: "100dvh",
      closeOnNavigation: false,
      autoFocus: false,
      panelClass: "image-viewer-overlay"
    })

    if (this.isDesktop) return

    let closedByHistory = false

    this.backNavigation.push({
      kind: "overlay",
      close: () => {
        closedByHistory = true
        dialogRef.close()
      }
    })

    dialogRef.afterClosed().subscribe(() => {
      if (!closedByHistory) this.backNavigation.pop()
    })
  }

  openImages(input: HTMLInputElement) {
    this.teamImage.prepare()
    input.click()
  }

  pasteIntoField(event: ClipboardEvent) {
    event.preventDefault()

    const images = [...(event.clipboardData?.files ?? [])].filter(file => file.type.startsWith("image/"))

    if (images.length > 0) {
      this.imagesPasted.emit(images)

      return
    }

    this.readLink(event.clipboardData?.getData("text") ?? "")
  }

  fieldChanged(event: Event) {
    const field = event.target as HTMLElement
    const text = field.textContent ?? ""

    if (text === "") field.replaceChildren()
    if (((event as InputEvent).data?.length ?? 0) > 1 && postLink(text)) this.submitField(event, field)
  }

  submitField(event: Event, field: HTMLElement) {
    event.preventDefault()
    this.readLink(field.textContent ?? "")
    field.replaceChildren()
  }

  private readLink(text: string) {
    const link = postLink(text)

    if (link) {
      this.postPasted.emit(link)
    } else {
      this.teamImage.refuseText()
    }
  }
}
