import { Component, computed, ElementRef, input, linkedSignal, output, viewChild } from "@angular/core"
import { MatIcon } from "@angular/material/icon"

@Component({
  selector: "app-pokemon-search-input",
  imports: [MatIcon],
  templateUrl: "./pokemon-search-input.component.html",
  styleUrl: "./pokemon-search-input.component.scss",
  host: {
    "[class.fit-content]": "fitContent()"
  }
})
export class PokemonSearchInputComponent {
  value = input.required<string>()
  ariaLabel = input.required<string>()
  dataCy = input.required<string>()
  placeholder = input("")
  searching = input(false)
  fitContent = input(false)

  pressed = output<MouseEvent>()
  cleared = output()
  valueChanged = output<string>()

  private typedValue = linkedSignal<{ value: string; searching: boolean }, string | null>({
    source: () => ({ value: this.value(), searching: this.searching() }),
    computation: () => null
  })

  displayedValue = computed(() => this.typedValue() ?? this.value())

  private inputElement = viewChild<ElementRef<HTMLInputElement>>("inputRef")

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value

    this.typedValue.set(value)
    this.valueChanged.emit(value)
  }

  setValue(value: string) {
    this.typedValue.set(value)
  }

  blur() {
    this.inputElement()?.nativeElement.blur()
  }

  isVisible(): boolean {
    return this.inputElement()?.nativeElement.offsetParent != null
  }
}
