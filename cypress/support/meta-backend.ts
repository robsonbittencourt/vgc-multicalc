import meta from "@cy-support/meta.json"
import { SpeedData } from "@data/speed-data"

export const META_SPEED = meta.speed as Record<string, SpeedData>

export function fakeMetaBackend() {
  cy.intercept("GET", "/api/meta/*", { statusCode: 200, body: meta }).as("meta")
}
