import { Injectable } from "@angular/core"
import { ActiveFilter, ColumnConfig, TableData } from "./filtered-table-types"
import { searchText } from "@shared/localize/search-text"

const MEGA = /-(mega|メガ|메가|超级|超級)/

@Injectable({
  providedIn: "root"
})
export class TableDataFilterService<T extends Record<string, any>> {
  filterDataByInput(data: TableData<T>[], selectedValues: string[], dataFilter: string): TableData<T>[] {
    let flattenedData = this.flattenedData(data)
    flattenedData = this.filter(dataFilter, flattenedData)

    const processedData = this.markSelectedAndActive(flattenedData, selectedValues)

    return [
      {
        group: "",
        data: processedData
      }
    ]
  }

  processAndOrderData(data: TableData<T>[], activeFilters: ActiveFilter[], columns: ColumnConfig<T>[], selectedValues: string[], sortColumn: keyof T | null, sortDirection: "asc" | "desc" | null): TableData<T>[] {
    const flattenedData = this.applyFilters(this.flattenedData(data), activeFilters, columns)
    const processedData = this.markSelectedAndActive(flattenedData, selectedValues)

    this.orderData(processedData, sortColumn, sortDirection)

    return [
      {
        group: "",
        data: processedData
      }
    ]
  }

  filterDataAndGrouping(data: TableData<T>[], activeFilters: ActiveFilter[], columns: ColumnConfig<T>[], selectedValues: string[]): TableData<T>[] {
    const result: TableData<T>[] = []

    for (const group of data) {
      const dataToProcess = this.applyFilters(group.data, activeFilters, columns)
      const processedGroup = this.markSelectedAndActive(dataToProcess, selectedValues)

      result.push({
        group: group.group,
        data: processedGroup
      })
    }

    return result
  }

  private applyFilters(data: T[], activeFilters: ActiveFilter[], columns: ColumnConfig<T>[]): T[] {
    let dataToProcess = [...data]

    activeFilters.forEach(filter => {
      const columnConfig = columns.find(col => String(col.field) === filter.field)
      if (columnConfig) {
        dataToProcess = dataToProcess.filter(item => {
          const fieldValue = item[columnConfig.field]

          if (Array.isArray(fieldValue)) return fieldValue.includes(filter.value)

          return fieldValue === filter.value
        })
      }
    })

    return dataToProcess
  }

  private markSelectedAndActive(data: T[], selectedValues: string[]) {
    const processedGroup = data.map(item => {
      return {
        ...item,
        selected: selectedValues.includes(item["name"])
      }
    }) as T[]

    return processedGroup
  }

  private flattenedData(data: TableData<T>[]): T[] {
    return data.flatMap(group => group.data)
  }

  private filter(value: string, values: T[]): T[] {
    const filterValue = this.normalizeValue(value)

    if (!filterValue) return values

    const label = (item: T) => this.labelOf(item)
    const englishName = (item: T) => item["name"] as string

    const criteria = [
      { nameOf: label, matches: (item: T) => this.matchesStartsWith(label(item), filterValue) },
      { nameOf: englishName, matches: (item: T) => this.matchesStartsWith(englishName(item), filterValue) },
      { nameOf: label, matches: (item: T) => this.matchesContains(label(item), filterValue) },
      { nameOf: englishName, matches: (item: T) => this.matchesContains(englishName(item), filterValue) }
    ]

    const relevance = values.map(item => ({ item, position: criteria.findIndex(criterion => criterion.matches(item)) }))

    return criteria.flatMap(({ nameOf }, position) =>
      this.orderByRelevance(
        relevance.filter(entry => entry.position === position).map(entry => entry.item),
        nameOf
      )
    )
  }

  private orderByRelevance(values: T[], nameOf: (item: T) => string): T[] {
    return [...values].sort((a, b) => this.normalizeValue(nameOf(a)).localeCompare(this.normalizeValue(nameOf(b))))
  }

  private labelOf(value: T): string {
    return value["label"] ?? value["name"]
  }

  private matchesStartsWith(name: string, filterValue: string): boolean {
    const normalizedName = this.normalizeValue(name)

    if (normalizedName.startsWith(filterValue)) return true

    const mega = normalizedName.match(MEGA)

    if (mega) {
      const baseName = normalizedName.slice(0, mega.index)
      const megaAliases = this.buildMegaAliases(normalizedName, baseName, mega[1])

      if (megaAliases.some(alias => alias.startsWith(filterValue) || alias.replaceAll("-", "").startsWith(filterValue))) return true
    }

    return false
  }

  private matchesContains(name: string, filterValue: string): boolean {
    const normalizedName = this.normalizeValue(name)

    return normalizedName.includes(filterValue)
  }

  private buildMegaAliases(normalizedName: string, baseName: string, megaWord: string): string[] {
    const afterBase = normalizedName.slice(baseName.length + 1)
    const variant = afterBase.slice(megaWord.length).replace(/^-/, "")

    const megaBase = megaWord + "-" + baseName
    const nameBase = baseName + "-" + megaWord

    if (!variant) return [megaBase, nameBase]

    return [megaBase + "-" + variant, nameBase + "-" + variant, megaBase, nameBase]
  }

  private normalizeValue(value: string): string {
    return searchText(value).replace(/\s+/g, "-")
  }

  private orderData(dataToProcess: T[], column: keyof T | null, direction: "asc" | "desc" | null) {
    if (column && direction) {
      dataToProcess.sort((a, b) => {
        let valueA: any = column === "name" ? this.labelOf(a) : a[column]
        let valueB: any = column === "name" ? this.labelOf(b) : b[column]

        if (typeof valueA === "string" && typeof valueB === "string") {
          valueA = valueA.toLowerCase()
          valueB = valueB.toLowerCase()
        }

        if (valueA < valueB) {
          return direction === "asc" ? -1 : 1
        }
        if (valueA > valueB) {
          return direction === "asc" ? 1 : -1
        }

        return 0
      })
    }
  }
}
