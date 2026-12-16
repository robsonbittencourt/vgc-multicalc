import { Component, computed, inject, input, output, viewChild } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { MatCheckbox, MatCheckboxChange } from "@angular/material/checkbox"
import { MatTooltip } from "@angular/material/tooltip"
import { KeyValuePair } from "@shared/input-autocomplete/input-autocomplete.component"
import { InputSelectComponent } from "@shared/input-select/input-select.component"
import { InputComponent } from "@shared/input/input.component"
import { CalcStore } from "@store/calc-store"
import { FieldStore } from "@store/field-store"
import { LanguageStore } from "@store/language-store"
import { localizedName } from "@data/i18n/localized-names"
import { FormToggleButtonComponent } from "@features/buttons/form-toggle-button/form-toggle-button.component"
import { AEGISLASH_FORMS, MORPEKO_FORMS, PALAFIN_FORMS } from "@features/buttons/form-toggle-button/form-toggle-forms"
import { TatsugiriButtonComponent } from "@features/buttons/tatsugiri-button/tatsugiri-button.component"
import { FireBoostButtonComponent } from "@features/buttons/fire-boost-button/fire-boost-button.component"
import { BattleBondButtonComponent } from "@features/buttons/battle-bond-button/battle-bond-button.component"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-ability-combo-box",
  templateUrl: "./ability-combo-box.component.html",
  styleUrls: ["./ability-combo-box.component.scss"],
  imports: [FormsModule, MatCheckbox, MatTooltip, InputComponent, InputSelectComponent, TatsugiriButtonComponent, FireBoostButtonComponent, BattleBondButtonComponent, FormToggleButtonComponent, LocalizeNamePipe, TranslatePipe]
})
export class AbilityComboBoxComponent {
  readonly aegislashForms = AEGISLASH_FORMS
  readonly palafinForms = PALAFIN_FORMS
  readonly morpekoForms = MORPEKO_FORMS

  pokemonId = input.required<string>()

  haveFocus = input<boolean>(false)

  tabIndex = input(0)

  isMobile = input(false)

  selected = output()

  lostFocus = output()

  valueChange = output<string>()

  openAbilityTableRequested = output()

  store = inject(CalcStore)
  fieldStore = inject(FieldStore)
  private languageStore = inject(LanguageStore)

  pokemon = computed(() => this.store.findPokemonById(this.pokemonId()))

  availableAbilities = computed<KeyValuePair[]>(() => {
    const abilities = this.pokemon().availableAbilities.map(a => a.name)
    const currentAbility = this.pokemon().ability.name
    const names = currentAbility && !abilities.includes(currentAbility) ? [...abilities, currentAbility] : abilities
    const language = this.languageStore.language()

    return names.map(name => ({ key: localizedName("abilities", name, language), value: name }))
  })

  stats: KeyValuePair[] = [
    { key: "Atk", value: "atk" },
    { key: "Def", value: "def" },
    { key: "Spa", value: "spa" },
    { key: "Spd", value: "spd" },
    { key: "Spe", value: "spe" }
  ]

  needsFullHp = computed(() => this.pokemon().hasAbility("Sturdy") && this.pokemon().hpPercentage < 100)

  abilityCheckDisabled = computed(() => {
    if (this.pokemon().hasAbility("Protosynthesis") && this.fieldStore.isSunActive()) return true
    if (this.pokemon().hasAbility("Quark Drive") && this.fieldStore.isTerrainElectric()) return true
    if (this.needsFullHp()) return true

    return false
  })

  abilityInput = viewChild<InputComponent>("abilityInput")

  blur() {
    this.abilityInput()?.blur()
  }

  toggleAbility(event: MatCheckboxChange) {
    if (this.pokemon().ability.is("Stamina")) {
      this.store.staminaOff(this.pokemonId(), !event.checked)

      return
    }

    this.store.abilityOn(this.pokemonId(), event.checked)
    if (event.checked) {
      this.store.higherStat(this.pokemonId(), undefined)
    }
  }

  onHigherStatValueChange(stat: string) {
    this.store.higherStat(this.pokemonId(), stat)
  }
}
