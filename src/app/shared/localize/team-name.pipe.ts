import { inject, Pipe, PipeTransform } from "@angular/core"
import { localizedTeamName } from "@app/i18n/team-name"
import { LanguageStore } from "@store/language-store"

@Pipe({
  name: "teamName",
  pure: false
})
export class TeamNamePipe implements PipeTransform {
  private languageStore = inject(LanguageStore)

  transform(name: string): string {
    return localizedTeamName(name, this.languageStore.language())
  }
}
