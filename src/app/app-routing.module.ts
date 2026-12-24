import { NgModule } from "@angular/core"
import { LocationStrategy } from "@angular/common"
import { RouteReuseStrategy, RouterModule, Routes } from "@angular/router"
import { languagePrefix, URL_LANGUAGES } from "@app/i18n/language-path"
import { PrerenderedTrailingSlashLocationStrategy } from "@app/services/prerendered-trailing-slash-location-strategy"
import { UserDataResolver } from "@store/user-data/user-data-resolver"
import { NotFoundPageComponent } from "@layout/not-found-page/not-found-page.component"
import { languageGuard, rootLanguageGuard } from "@app/routes/language.guard"
import { LanguageRouteReuseStrategy } from "@app/routes/language-route-reuse-strategy"
import { pasteImportGuard } from "@app/routes/paste-import.guard"

const pages: Routes = [
  { path: "", loadComponent: () => import("@app/routes/home-route.component").then(m => m.HomeRouteComponent) },
  { path: "one-vs-one", loadComponent: () => import("@app/routes/one-vs-one-route.component").then(m => m.OneVsOneRouteComponent) },
  { path: "team-vs-many", canActivate: [pasteImportGuard], loadComponent: () => import("@app/routes/team-vs-many-route.component").then(m => m.TeamVsManyRouteComponent) },
  { path: "many-vs-team", loadComponent: () => import("@app/routes/many-vs-team-route.component").then(m => m.ManyVsTeamRouteComponent) },
  { path: "speed-calc", loadComponent: () => import("@app/routes/speed-calc-route.component").then(m => m.SpeedCalcRouteComponent) },
  { path: "type-calc", loadComponent: () => import("@app/routes/type-calc-route.component").then(m => m.TypeCalcRouteComponent) },
  { path: "probability-calc", loadComponent: () => import("@app/routes/probability-calc-route.component").then(m => m.ProbabilityCalcRouteComponent) },
  { path: "boxes", loadComponent: () => import("@app/routes/boxes-route.component").then(m => m.BoxesRouteComponent) },
  { path: "teams", loadComponent: () => import("@app/routes/community-teams-route.component").then(m => m.CommunityTeamsRouteComponent) },
  {
    path: "how-to-use",
    loadComponent: () => import("@app/routes/how-to-use-route.component").then(m => m.HowToUseRouteComponent),
    children: [
      { path: "", loadComponent: () => import("@pages/how-to-use/how-to-use.component").then(m => m.HowToUseComponent) },
      { path: "video", loadComponent: () => import("@pages/how-to-use/how-to-use-video/how-to-use-video.component").then(m => m.HowToUseVideoComponent) },
      { path: "one-vs-one", loadComponent: () => import("@pages/how-to-use/how-to-use-simple-calc/how-to-use-simple-calc.component").then(m => m.HowToUseSimpleCalcComponent) },
      { path: "team-vs-many", loadComponent: () => import("@pages/how-to-use/how-to-use-team-vs-many/how-to-use-team-vs-many.component").then(m => m.HowToUseTeamVsManyComponent) },
      { path: "many-vs-team", loadComponent: () => import("@pages/how-to-use/how-to-use-many-vs-team/how-to-use-many-vs-team.component").then(m => m.HowToUseManyVsTeamComponent) },
      { path: "import-data", loadComponent: () => import("@pages/how-to-use/how-to-use-import/how-to-use-import.component").then(m => m.HowToUseImportComponent) },
      { path: "export-data", loadComponent: () => import("@pages/how-to-use/how-to-use-export/how-to-use-export.component").then(m => m.HowToUseExportComponent) },
      { path: "sp-optimizer", loadComponent: () => import("@pages/how-to-use/how-to-use-sp-optimizer/how-to-use-sp-optimizer.component").then(m => m.HowToUseSpOptimizerComponent) },
      { path: "speed-calc", loadComponent: () => import("@pages/how-to-use/how-to-use-speed-calc/how-to-use-speed-calc.component").then(m => m.HowToUseSpeedCalcComponent) },
      { path: "probability-calc", loadComponent: () => import("@pages/how-to-use/how-to-use-probability/how-to-use-probability.component").then(m => m.HowToUseProbabilityComponent) },
      { path: "type-calc", loadComponent: () => import("@pages/how-to-use/how-to-use-type-calc/how-to-use-type-calc.component").then(m => m.HowToUseTypeCalcComponent) },
      { path: "teams", loadComponent: () => import("@pages/how-to-use/how-to-use-teams/how-to-use-teams.component").then(m => m.HowToUseTeamsComponent) }
    ]
  },
  { path: "paste", loadComponent: () => import("@app/routes/create-paste-route.component").then(m => m.CreatePasteRouteComponent) },
  { path: "team-list", loadComponent: () => import("@app/routes/team-list-route.component").then(m => m.TeamListRouteComponent) },
  { path: "feedback", loadComponent: () => import("@app/routes/feedback-route.component").then(m => m.FeedbackRouteComponent) }
]

const appRoutes: Routes = [
  ...URL_LANGUAGES.map(language => ({ path: languagePrefix(language).slice(1), data: { languageRoot: true, language }, canActivate: [languageGuard], children: pages })),
  {
    path: "",
    data: { languageRoot: true },
    canActivateChild: [rootLanguageGuard],
    children: [
      ...pages,
      { path: "data/:userDataId", loadComponent: () => import("@app/routes/user-data-route.component").then(m => m.UserDataRouteComponent), resolve: { userData: UserDataResolver } },
      { path: "paste/:id", loadComponent: () => import("@app/routes/paste-route.component").then(m => m.PasteRouteComponent) }
    ]
  },
  { path: "404", component: NotFoundPageComponent },
  { path: "**", component: NotFoundPageComponent }
]

@NgModule({
  declarations: [],
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule],
  providers: [
    { provide: LocationStrategy, useClass: PrerenderedTrailingSlashLocationStrategy },
    { provide: RouteReuseStrategy, useClass: LanguageRouteReuseStrategy }
  ]
})
export class AppRoutingModule {}
