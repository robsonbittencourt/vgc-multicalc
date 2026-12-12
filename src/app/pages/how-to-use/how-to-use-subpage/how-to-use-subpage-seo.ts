import { Directive } from "@angular/core"
import { PageSeo, usePageSeo } from "@app/services/seo.service"

@Directive()
export abstract class HowToUseSubpageSeo {
  protected abstract readonly page: Pick<PageSeo, "path" | "title" | "description">

  constructor() {
    usePageSeo(() => ({ ...this.page, breadcrumb: { label: "How to Use", path: "/how-to-use" } }))
  }
}
