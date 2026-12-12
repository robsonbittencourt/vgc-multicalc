import { Injectable } from "@angular/core"
import { ActivatedRouteSnapshot, BaseRouteReuseStrategy, Route } from "@angular/router"

@Injectable()
export class LanguageRouteReuseStrategy extends BaseRouteReuseStrategy {
  override shouldReuseRoute(future: ActivatedRouteSnapshot, current: ActivatedRouteSnapshot): boolean {
    return super.shouldReuseRoute(future, current) || isSameScreen(future.routeConfig!, current.routeConfig!)
  }
}

function isSameScreen(future: Route, current: Route): boolean {
  if (future.loadComponent) return future.loadComponent === current.loadComponent

  return !!future.data?.["languageRoot"] && !!current.data?.["languageRoot"]
}
