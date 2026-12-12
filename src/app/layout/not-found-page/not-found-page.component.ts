import { Component, inject, OnInit } from "@angular/core"
import { Meta, Title } from "@angular/platform-browser"
import { RouterLink } from "@angular/router"
import { LanguageUrlService } from "@app/services/language-url.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-not-found-page",
  templateUrl: "./not-found-page.component.html",
  styleUrls: ["./not-found-page.component.scss"],
  imports: [RouterLink, TranslatePipe]
})
export class NotFoundPageComponent implements OnInit {
  languageUrl = inject(LanguageUrlService)

  private meta = inject(Meta)
  private title = inject(Title)

  ngOnInit() {
    this.title.setTitle("Page Not Found — VGC Multi Calc")
    this.meta.updateTag({ name: "robots", content: "noindex, follow" })
  }
}
