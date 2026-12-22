import { Component, computed, inject, input } from "@angular/core"
import { MatButtonToggle } from "@angular/material/button-toggle"
import { Pokemon } from "@multicalc/model"
import { StageSelectComponent } from "@shared/stage-select/stage-select.component"
import { WidgetComponent } from "@shared/widget/widget.component"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"
import { AccuracyConditionsStore } from "@store/accuracy-conditions-store"

@Component({
  selector: "app-probability-target",
  imports: [WidgetComponent, MatButtonToggle, StageSelectComponent, LocalizeNamePipe, TranslatePipe],
  templateUrl: "./probability-target.component.html",
  styleUrl: "./probability-target.component.scss"
})
export class ProbabilityTargetComponent {
  pokemon = input<Pokemon | null>(null)
  conditionsStore = inject(AccuracyConditionsStore)

  hasZoomLens = computed(() => this.pokemon()?.hasItem("Zoom Lens") ?? false)
}
