import { booleanAttribute, Component, inject, input } from "@angular/core"
import { MatButtonToggle, MatButtonToggleGroup } from "@angular/material/button-toggle"
import { WidgetComponent } from "@shared/widget/widget.component"
import { FieldStore } from "@store/field-store"
import { FeatureFlagsStore } from "@store/feature-flags-store"
import { FIELD_CONTEXT } from "@store/tokens/field-context.token"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-field",
  templateUrl: "./field.component.html",
  styleUrls: ["./field.component.scss"],
  imports: [WidgetComponent, MatButtonToggleGroup, MatButtonToggle, TranslatePipe]
})
export class FieldComponent {
  onlySpeed = input(false, { transform: booleanAttribute })
  oneVsOne = input(false, { transform: booleanAttribute })

  fieldStore = inject(FieldStore)
  features = inject(FeatureFlagsStore)

  private readonly opponentsAttack = inject(FIELD_CONTEXT) === "many-vs-team"

  readonly attackerLabel = this.opponentsAttack ? "Opponents - Attacker" : "Your Team - Attacker"
  readonly defenderLabel = this.opponentsAttack ? "Your Team - Defender" : "Opponents - Defender"
}
