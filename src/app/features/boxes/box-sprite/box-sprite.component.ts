import { Component, computed, input } from "@angular/core"
import { getItemData } from "@data/item-data"
import { PokemonSpriteComponent } from "@features/pokemon-sprite/pokemon-sprite.component"

@Component({
  selector: "app-box-sprite",
  template: `
    <app-pokemon-sprite [name]="name()" />
    @if (itemSprite(); as sprite) {
      <img class="item" src="assets/sprites/items/{{ sprite }}.webp" loading="lazy" draggable="false" alt="" />
    }
  `,
  styleUrl: "./box-sprite.component.scss",
  imports: [PokemonSpriteComponent]
})
export class BoxSpriteComponent {
  name = input.required<string>()
  item = input<string>()

  itemSprite = computed(() => {
    const item = this.item()

    return item && item !== "(none)" ? getItemData(item)?.sprite : undefined
  })
}
