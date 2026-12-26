import { Component, computed, inject, input, output } from "@angular/core"
import { ITEM_DETAILS } from "@data/item-data"
import { availableItemNames } from "@configuration/available-items"
import { MetaService } from "@app/services/meta.service"
import { CalcStore } from "@store/calc-store"
import { FilterableTableComponent } from "@features/pokemon-build//tables/filterable-table/filterable-table.component"
import { ColumnConfig, TableData } from "@features/pokemon-build/tables/filterable-table/filtered-table-types"
import { FeatureFlagsStore } from "@store/feature-flags-store"
import { LanguageStore } from "@store/language-store"
import { localizedName } from "@data/i18n/localized-names"
import { localizedDescription } from "@data/i18n/descriptions"

interface ItemRow {
  group: "Meta" | "Items" | "Pokémon specific items" | "Useless items"
  name: string
  label?: string
  description: string
  sprite: string
}

@Component({
  selector: "app-items-table",
  imports: [FilterableTableComponent],
  templateUrl: "./items-table.component.html",
  styleUrl: "./items-table.component.scss"
})
export class ItemsTableComponent {
  private featureFlags = inject(FeatureFlagsStore)
  private languageStore = inject(LanguageStore)
  private metaService = inject(MetaService)

  pokemonId = input.required<string>()
  dataFilter = input.required<string>()
  haveFocus = input.required<boolean>()
  isMobile = input<boolean>(false)
  fillHeight = input<boolean>(false)

  itemSelected = output<string>()
  firstItemFromList = output<string>()
  escapeWasPressed = output()

  store = inject(CalcStore)

  pokemon = computed(() => this.store.findPokemonById(this.pokemonId()))

  actualItem = computed(() => {
    return [this.pokemon().item]
  })

  itemsData = computed(() => this.groupItemsByGroup())

  itemColumns: ColumnConfig<ItemRow>[] = [
    new ColumnConfig<ItemRow>({
      field: "sprite",
      isImageColumn: true,
      displayFn: (item: ItemRow) => `assets/sprites/items/${item.sprite}.webp`,
      alignLeft: true,
      width: "small"
    }),
    new ColumnConfig<ItemRow>({
      field: "name",
      header: "Name",
      sortable: true,
      alignLeft: true,
      width: "medium",
      freezeOnMobile: true,
      displayFn: (item: ItemRow) => item.label ?? item.name
    }),
    new ColumnConfig<ItemRow>({ field: "description", header: "Description", description: "Description", clampText: true, alignLeft: true, width: "fill" })
  ]

  groupItemsByGroup(): TableData<ItemRow>[] {
    const currentPokemon = this.pokemon()
    const pokemonMoveset = this.metaService.pokemonMoveset(currentPokemon.name)
    const metaItems = pokemonMoveset?.metaItems || []

    const availableNames = availableItemNames(this.featureFlags.allItems())
    const language = this.languageStore.language()
    const allItems = Object.entries(ITEM_DETAILS)
      .filter(([key]) => availableNames.includes(key))
      .map(([, value]): ItemRow => ({ ...value, label: localizedName("items", value.name, language), description: localizedDescription("items", value.name, language) }))

    const metaItemSet = new Set(metaItems.map(item => item.toLowerCase().replace(/[^a-z0-9]/g, "")))

    const groupedData = allItems.reduce(
      (acc, item) => {
        const isMetaItem = metaItems.length > 0 && this.isMetaItem(item, metaItemSet)
        const isFallbackItemNotInMeta = metaItems.length > 0 && !isMetaItem && item.group === "Meta"

        const groupName = isMetaItem ? "Meta" : isFallbackItemNotInMeta ? "Items" : item.group

        if (!acc[groupName]) {
          acc[groupName] = []
        }

        acc[groupName].push(item)
        return acc
      },
      {} as Record<ItemRow["group"], ItemRow[]>
    )

    const result = Object.keys(groupedData).map(groupName => ({
      group: groupName as ItemRow["group"],
      data: groupedData[groupName as ItemRow["group"]]
    }))

    const orderedResult = [
      result.find(data => data.group == "Meta") as TableData<ItemRow>,
      result.find(data => data.group == "Items") as TableData<ItemRow>,
      result.find(data => data.group == "Pokémon specific items") as TableData<ItemRow>,
      result.find(data => data.group == "Useless items") as TableData<ItemRow>
    ]

    return orderedResult.filter(g => g !== undefined)
  }

  private isMetaItem(item: ItemRow, metaItemSet: Set<string>): boolean {
    const normalizedItemName = item.name.toLowerCase().replace(/[^a-z0-9]/g, "")
    return metaItemSet.has(normalizedItemName)
  }
}
