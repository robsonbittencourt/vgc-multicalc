import { Injectable, signal } from "@angular/core"
import { contextFieldData } from "@store/utils/context-field-data"

@Injectable({ providedIn: "root" })
export class ActiveFieldService {
  readonly activeStore = signal<any>(null)
  readonly initialFieldData = signal<Record<string, any> | null>(null)

  fieldDataFor(context: string): any {
    return contextFieldData(this.initialFieldData(), context)
  }
}
