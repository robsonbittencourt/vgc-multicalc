import { DOCUMENT } from "@angular/common"
import { effect, inject, Injectable } from "@angular/core"
import { Meta, Title } from "@angular/platform-browser"
import { languagePath, URL_LANGUAGES } from "@app/i18n/language-path"
import { translateTo } from "@app/i18n/ui-text"
import { JsonLdService } from "@app/services/json-ld.service"
import { LanguageUrlService } from "@app/services/language-url.service"
import { ogImagePath, OgScreen } from "@app/services/og-image"
import { Language } from "@data/i18n/localized-names"
import { LanguageStore } from "@store/language-store"

export type PageSeo = {
  path: string
  title: string
  description: string
  canonicalPath?: string
  image?: OgScreen
  breadcrumb?: { label: string; path: string }
}

const SITE = "https://vgcmulticalc.com"

const HREFLANGS: Record<Language, string[]> = {
  en: ["en", "x-default"],
  es: ["es"],
  "es-419": ["es-MX", "es-AR", "es-CL", "es-CO", "es-PE"],
  ja: ["ja"],
  fr: ["fr"],
  de: ["de"],
  it: ["it"],
  ko: ["ko"],
  "zh-Hans": ["zh-Hans"],
  "zh-Hant": ["zh-Hant"],
  "pt-BR": ["pt-BR"]
}

@Injectable({ providedIn: "root" })
export class SeoService {
  private document = inject(DOCUMENT)
  private meta = inject(Meta)
  private title = inject(Title)
  private jsonLd = inject(JsonLdService)
  private languageStore = inject(LanguageStore)
  private languageUrl = inject(LanguageUrlService)

  update(page: PageSeo) {
    const translate = translateTo(this.languageStore.language())
    const urlLanguage = this.languageUrl.urlLanguage()
    const title = translate(page.title)
    const description = translate(page.description)
    const canonical = pageUrl(page.canonicalPath ?? page.path, urlLanguage)
    const image = `${SITE}/${ogImagePath(page.image ?? "home", urlLanguage)}`

    this.title.setTitle(title)
    this.meta.updateTag({ name: "description", content: description })
    this.meta.updateTag({ property: "og:title", content: title })
    this.meta.updateTag({ property: "og:description", content: description })
    this.meta.updateTag({ property: "og:url", content: canonical })
    this.meta.updateTag({ property: "og:type", content: "website" })
    this.meta.updateTag({ property: "og:image", content: image })
    this.meta.updateTag({ name: "twitter:card", content: "summary_large_image" })
    this.meta.updateTag({ name: "twitter:title", content: title })
    this.meta.updateTag({ name: "twitter:description", content: description })
    this.meta.updateTag({ name: "twitter:image", content: image })
    this.updateCanonical(canonical)
    this.updateAlternates(page)

    if (!page.breadcrumb) return

    this.jsonLd.set("breadcrumb", {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: translate("Home"), item: pageUrl("/", urlLanguage) },
        { "@type": "ListItem", position: 2, name: translate(page.breadcrumb.label), item: pageUrl(page.breadcrumb.path, urlLanguage) }
      ]
    })
  }

  private updateCanonical(url: string) {
    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]')

    if (!canonical) {
      canonical = this.document.createElement("link")
      canonical.setAttribute("rel", "canonical")
      this.document.head.appendChild(canonical)
    }

    canonical.setAttribute("href", url)
  }

  private updateAlternates(page: PageSeo) {
    this.document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(link => link.remove())

    if (page.canonicalPath) return

    for (const language of ["en", ...URL_LANGUAGES] as Language[]) {
      for (const hreflang of HREFLANGS[language]) {
        const link = this.document.createElement("link")
        link.setAttribute("rel", "alternate")
        link.setAttribute("hreflang", hreflang)
        link.setAttribute("href", pageUrl(page.path, language))
        this.document.head.appendChild(link)
      }
    }
  }
}

export function usePageSeo(page: () => PageSeo) {
  const seo = inject(SeoService)

  effect(() => seo.update(page()))
}

function pageUrl(path: string, language: Language): string {
  return SITE + `${languagePath(path, language)}/`.replace(/\/+$/, "/")
}
