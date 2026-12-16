import { Component, input, model, OnInit } from "@angular/core"
import { MatButton } from "@angular/material/button"
import { TranslatePipe } from "@shared/localize/translate.pipe"

const STORAGE_KEY = "announcementDismissed"

export interface AnnouncementItem {
  text: string
  image?: string
  video?: string
  textAfterMedia?: boolean
}

@Component({
  selector: "app-announcement-popup",
  templateUrl: "./announcement-popup.component.html",
  styleUrl: "./announcement-popup.component.scss",
  imports: [MatButton, TranslatePipe]
})
export class AnnouncementPopupComponent implements OnInit {
  title = input.required<string>()
  items = input.required<AnnouncementItem[]>()
  version = input.required<string>()
  waiting = input(false)

  visible = model(false)

  ngOnInit() {
    if (typeof localStorage === "undefined") return

    if (localStorage.getItem("announcementBypass") === "true") return

    this.visible.set(localStorage.getItem(STORAGE_KEY) !== this.version())
  }

  close() {
    this.visible.set(false)
  }

  dismissForever() {
    localStorage.setItem(STORAGE_KEY, this.version())
    this.visible.set(false)
  }
}
