import { importProvidersFrom, provideZonelessChangeDetection } from "@angular/core"
import { provideHttpClient, withFetch } from "@angular/common/http"
import { bootstrapApplication, BootstrapContext } from "@angular/platform-browser"
import { provideServerRendering, withRoutes } from "@angular/ssr"
import { AppRoutingModule } from "@app/app-routing.module"
import { AppComponent } from "@app/app.component"
import { API_ORIGIN } from "@app/services/api-origin"
import { serverRoutes } from "@app/app.routes.server"

declare const process: { env: Record<string, string | undefined> }

const SITE_ORIGIN = "https://vgcmulticalc.com"

const bootstrap = (context?: BootstrapContext) =>
  bootstrapApplication(
    AppComponent,
    {
      providers: [importProvidersFrom(AppRoutingModule), provideZonelessChangeDetection(), provideHttpClient(withFetch()), provideServerRendering(withRoutes(serverRoutes)), { provide: API_ORIGIN, useValue: process.env["API_ORIGIN"] ?? SITE_ORIGIN }]
    },
    context
  )

export default bootstrap
