import { Component, computed, input, output } from "@angular/core"
import { KeyValuePair } from "@shared/input-autocomplete/input-autocomplete.component"
import { InputSelectComponent } from "@shared/input-select/input-select.component"

@Component({
  selector: "app-stage-select",
  imports: [InputSelectComponent],
  templateUrl: "./stage-select.component.html",
  styleUrl: "./stage-select.component.scss"
})
export class StageSelectComponent {
  label = input.required<string>()
  stage = input.required<number>()
  stageChange = output<number>()

  readonly stages: KeyValuePair[] = [6, 5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5, -6].map(stage => ({ key: this.stageLabel(stage), value: `${stage}` }))

  selectedStage = computed(() => `${this.stage()}`)

  onStageChange(stage: string) {
    this.stageChange.emit(Number(stage))
  }

  private stageLabel(stage: number): string {
    if (stage === 0) return "--"

    return stage > 0 ? `+${stage}` : `${stage}`
  }
}
