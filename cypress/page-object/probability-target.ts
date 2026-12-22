export class ProbabilityTarget {
  selectEvasionStage(stage: string) {
    cy.get('[data-cy="probability-target-evasion-stage"]').find('[data-cy="input-select"]').click()
    cy.get("mat-option").contains(stage).click()
    cy.get("mat-option").should("not.exist")
  }

  toggleBrightPowder() {
    cy.get('[data-cy="probability-target-bright-powder"]').click()
  }

  toggleSandVeil() {
    cy.get('[data-cy="probability-target-sand-veil"]').click()
  }

  toggleSnowCloak() {
    cy.get('[data-cy="probability-target-snow-cloak"]').click()
  }

  toggleTangledFeet() {
    cy.get('[data-cy="probability-target-tangled-feet"]').click()
  }

  toggleAlreadyMoved() {
    cy.get('[data-cy="probability-target-already-moved"]').click()
  }

  evasionStageIs(stage: string) {
    cy.get('[data-cy="probability-target-evasion-stage"]').find('[data-cy="input-select"]').should("contain.text", stage)
  }

  brightPowderIsOn() {
    cy.get('[data-cy="probability-target-bright-powder"]').should("have.class", "mat-button-toggle-checked")
  }

  sandVeilIsOn() {
    cy.get('[data-cy="probability-target-sand-veil"]').should("have.class", "mat-button-toggle-checked")
  }

  sandVeilIsOff() {
    cy.get('[data-cy="probability-target-sand-veil"]').should("not.have.class", "mat-button-toggle-checked")
  }

  tangledFeetIsOn() {
    cy.get('[data-cy="probability-target-tangled-feet"]').should("have.class", "mat-button-toggle-checked")
  }

  alreadyMovedIsHidden() {
    cy.get('[data-cy="probability-target-already-moved"]').should("not.exist")
  }
}
