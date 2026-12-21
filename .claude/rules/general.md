---
trigger: always_on
---

---

## alwaysApply: true

# VGC Multi Calc - Angular Project Rules

## Git Rules

- **Read-only git commands are allowed**: `git log`, `git show`, `git diff`, `git status`, `git blame` and similar inspection commands may be run freely to investigate history.
- **NEVER modify git state**: Do not run `git add`, `git commit`, `git push`, `git mv`, `git stash`, `git reset`, `git revert`, `git checkout`, `git rebase`, or any other command that writes to the repository. The user handles all version control.
- **Exception**: when the user explicitly authorizes a write command (e.g. "pode commitar"), run it.

## Dependencies

- **Always use exact versions** in `package.json`: never use `^` or `~` prefixes. Pin to the exact version currently installed (check `package-lock.json` for the resolved version).

## Agent Behavior

- **Do NOT over-deliver**: Only implement what was explicitly requested by the user. If a helper method is requested, do not create new test cases or features unless specifically asked. Focus on the core request to avoid unnecessary changes and potential side effects.
- **Report conclusions, not your own detours**: Never explain bugs you introduced and fixed yourself along the way (a broken script, a wrong regex, a bad assumption in your own tooling). It is noise that makes the user think the project has a bug it never had. Report only what is true about the project now, and findings that affect the user's decisions. If your own mistake changed a number you already reported, state the corrected number plainly — without narrating the mistake.
- **Be objective: report only what matters**: The report exists to keep the user's understanding of the task accurate and to let the task move forward well. Include what changed, what it means, and any decision the user needs to make. Omit internal details: how you built or validated your tooling, intermediate steps, sanity checks that passed, methodology that only confirmed what you already reported. Prefer a short, direct answer over an exhaustive one — if a finding does not change what the user thinks or does, leave it out.

## Project Overview

This is an Angular 20.3.12 application for Pokémon VGC (Video Game Championships) damage and probability calculations. The project uses modern Angular patterns including signals, standalone components, and is zoneless.

## Core Technologies

- **Angular**: 20.3.12 (latest)
- **State Management**: NgRx Signal Store (@ngrx/signals)
- **Reactivity**: Angular Signals (zoneless application)
- **UI Framework**: Angular Material
- **Testing**: Cypress (E2E), Vitest (Unit)
- **TypeScript**: 5.9.3 with strict mode enabled

## Project Structure

```
src/
├── app/                # Presentation + orchestration (Angular)
│   ├── layout/         # App shell (header, footer, nav)
│   ├── pages/          # Page-level components (one per route)
│   ├── features/       # Feature-specific components
│   ├── shared/         # Reusable UI components
│   ├── configuration/  # Feature flags and app config
│   ├── routes/         # Route components
│   ├── services/       # App/browser services
│   ├── store/          # NgRx Signal Store implementations
│   └── assets/         # Static assets (fonts, icons, sprites, media)
└── domain/             # Framework-free domain (no Angular)
    ├── multicalc/      # Domain logic per feature; public barrels per module
    ├── calc/           # Pure calculation engine (public API @calc)
    └── data/           # Reference game data — base layer (@data)
```

Reading a team from an image comes from the private `@robsonbittencourt/champions-ocr` package, an optional dependency. Import it only through `@ocr`, which falls back to `src/app/features/team-image/ocr-unavailable.ts` when the package is not installed (forks without access); the domain never imports it.

## Mobile Screens

Every mobile calc screen is built on `MobileCalcShellComponent` (`@shared/mobile-calc-shell`).
Never rebuild the skeleton by hand.

The shell owns the container, the swipe viewport, the tab panels track and the bottom nav.
A screen declares its tabs once and the shell derives everything else from that list:

```typescript
readonly tabs: CalcTab<MyScreenTab>[] = [
  { id: "results", label: "Results", icon: "calculate" },
  { id: "teams", label: "Teams", icon: "pokeball", svgIcon: true }
]

readonly homeTab = this.tabs[0].id
```

Rules that come with it:

- **The first tab is the home tab.** Back always unwinds towards `tabs[0]`.
- **Panel order must match `tabs` order** — the swipe track relies on DOM order.
- **Back navigation is declared, not wired.** Register the resolvers once in the constructor;
  a missing `tab` or `overlay` resolver is a compile error.
- **Team creation belongs to `MobileCreationFlowService`**, provided per page. Never
  re-implement `addingPokemon` / origin tab / settling state in the component.
- **Screen switches from the menu use `replaceUrl`** and unwind their own history entries
  first. Back is scoped to the current screen and never crosses the menu boundary.

## Path Aliases (TypeScript)

Always use path aliases instead of relative imports:

- `@app/*` → `src/app/*`
- `@shared/*` → `src/app/shared/*`
- `@layout/*` → `src/app/layout/*`
- `@features/*` → `src/app/features/*`
- `@pages/*` → `src/app/pages/*`
- `@configuration/*` → `src/app/configuration/*`
- `@store/*` → `src/app/store/*`
- `@data/*` → `src/domain/data/*`
- `@multicalc/*` → `src/domain/multicalc/*`
- `@calc` → `src/domain/calc/index.ts` (public API only; `@calc/*` internals are private)
- `@calc-bridge`, `@pokemon-repository` → domain adapters (public barrels)

**Never use relative imports like `../` or `../../`** - use path aliases instead.

## Angular Component Patterns

### Standalone Components

All components must be standalone:

```typescript
@Component({
  selector: "app-example",
  imports: [/* dependencies */],
  templateUrl: "./example.component.html",
  styleUrl: "./example.component.scss"
})
```

### Signals for Reactivity

- Use Angular Signals (`signal()`, `computed()`, `effect()`) for all reactive state
- This is a **zoneless** application - do not rely on Zone.js
- Use `input()` and `output()` for component communication
- Use `model()` for two-way binding

### Dependency Injection

- Use `inject()` function instead of constructor injection:

```typescript
export class MyComponent {
  store = inject(CalculatorStore)
  service = inject(MyService)
}
```

### Component Selectors

- Component selectors: `app-*` prefix, kebab-case (e.g., `app-probability-calc`)
- Directive selectors: `app` prefix, camelCase (e.g., `appDirective`)

## State Management (NgRx Signal Store)

### Store Pattern

- All stores extend `signalStore` from `@ngrx/signals`
- Use `withState()` for initial state
- Use `withHooks()` for lifecycle hooks
- Use `patchState()` to update state
- Use `computed()` for derived state

Example:

```typescript
export class MyStore extends signalStore({ protectedState: false }, withState({/* initial state */}), withHooks({/* hooks */})) {
  // Methods that use patchState
}
```

### Store Location

- Stores are located in `src/app/store/`
- Import stores using `@store/*` path alias

## TypeScript Conventions

### Strict Mode

- TypeScript strict mode is enabled
- Always provide explicit types
- Use `any` only when absolutely necessary (ESLint allows it, but prefer proper types)
- Use `Partial<>`, `Record<>`, and utility types appropriately

### Type Definitions

- Domain types are in `src/domain/multicalc/types.ts`
- Store-specific types are co-located with stores
- Use descriptive type names

### Naming Conventions

- Classes: PascalCase (e.g., `CalculatorStore`)
- Interfaces/Types: PascalCase (e.g., `PokemonState`)
- Variables/Functions: camelCase (e.g., `activePokemon`)
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_TEAM_SIZE`)
- Files: kebab-case (e.g., `calculator-store.ts`)

## Code Organization

### Imports Order

1. Angular core imports
2. Angular feature imports
3. Third-party library imports
4. Path alias imports (grouped by alias)
5. Relative imports (avoid when possible)

Example:

```typescript
import { Component, computed, inject } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { signalStore, withState } from "@ngrx/signals"
import { CalcStore } from "@store/calc-store"
import { Pokemon } from "@multicalc/model"
```

### File Structure

Each component should have:

- `.ts` - Component class
- `.html` - Template
- `.scss` - Styles
- `.spec.ts` - Unit tests (if applicable)

## Styling

### CSS Variables

- Every spacing, radius, font size, shadow and color comes from a design token: see `.claude/rules/design-system.md`
- Colors are defined in `src/app/themes.css`; dimension tokens on `:root` in `src/app/styles.scss`; the SCSS base font size in `src/app/variables.scss`

### SCSS Organization

- Use SCSS for component styles
- Follow BEM-like naming when appropriate
- Use CSS custom properties for dynamic values

## Testing

- In tests that depends of a value, create with a random value and inform this. Avoid generic tests like expect x is greater than 0. I want to validate real values.

### Unit Tests

- Use Vitest for unit tests
- Test files: `*.spec.ts`
- Location: Co-located with source files
- Always use the Given/When/Then format. Without comments, just a space between the blocks.

### E2E Tests

- Use Cypress for E2E tests
- Location: `cypress/e2e/`
- Page objects: `cypress/page-object/`
- Always try encapsulate page access in page objects. Avoid cy.get in tests directly.

### Test Data Attributes

- Use `data-cy` attributes for Cypress selectors
- Example: `data-cy="team-score-donut"`
