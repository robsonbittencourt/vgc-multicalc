---
paths:
  - "src/**/*.scss"
  - "src/**/*.css"
  - "src/**/*.html"
---

# Design System

Every visual value in a component stylesheet comes from a **design token** (a CSS custom property).
Components never invent their own spacing, radius, font size, shadow or color.
If no token fits, the design is wrong or a token is missing — add the token here first, then use it.

Tokens say **which values** are allowed. `visual-identity.md` says **when** to use them and which patterns to avoid.
A screen built only from tokens can still be off-identity: read both before writing UI.

## Where the tokens live

| File                     | What it holds                                                                                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/themes.css`     | **Colors.** Theme-independent tokens on `body`, per-theme `--primary`/`--highlight`/`--highlight-border` on `.<name>-theme`. Light/dark via `light-dark()` |
| `src/app/styles.scss`    | **Dimensions** on `:root`: spacing, radius, font size, shadow, sprite size                                                                                 |
| `src/app/variables.scss` | SCSS-only base font size (`$font-size`, `$font-size-mobile`). Used by Material overrides and form controls, not by regular components                      |

## Why `em`

The body font size is responsive: `clamp(10px, 0.7vw, 14px)` on desktop, `14px` below 1280px (mobile/tablet).
Spacing and font-size tokens are in `em`, so every component scales with it. A `px` value does not scale and
breaks the proportion between text and whitespace across screen widths.

Tokens are **not** registered with `@property`, so an `em` token resolves against the element that uses it,
exactly like writing the literal value there.

## Spacing — `padding`, `margin`, `gap`

| Token         | Value   | Typical use                                   |
| ------------- | ------- | --------------------------------------------- |
| `--space-2xs` | 0.125em | Hairline gaps between tightly coupled items   |
| `--space-xs`  | 0.25em  | Label ↔ input, icon ↔ text, dense table cells |
| `--space-sm`  | 0.5em   | Default gap inside a control group            |
| `--space-md`  | 0.75em  | Gap between widgets, list items               |
| `--space-lg`  | 1em     | Widget padding, gap between sections          |
| `--space-xl`  | 1.5em   | Gap between large blocks                      |
| `--space-2xl` | 2em     | Page-level separation                         |
| `--space-3xl` | 3em     | Hero / empty-state breathing room             |

- `0` and `auto` stay literal.
- Negative margins (optical nudges) stay literal.
- Layout clearances that are not "spacing" (e.g. `padding-bottom: 6em` to clear the bottom nav) stay literal.
- Combining is fine: `padding: var(--space-sm) var(--space-md)`.

## Control height — `height`

| Token              | Value | Use                                                                                                                   |
| ------------------ | ----- | --------------------------------------------------------------------------------------------------------------------- |
| `--control-height` | 30px  | Height of `app-input-select`, and of anything that must line up with it (mobile type badges, the Fire Boost icon box) |

In `px` on purpose: the select height comes from Material's fixed line-height, not from the responsive body font.
Size neighbours with this token instead of tuning padding or margins until they match.

## Radius — `border-radius`

| Token            | Value | Use                                                     |
| ---------------- | ----- | ------------------------------------------------------- |
| `--radius-sm`    | 4px   | Inputs, buttons, small badges                           |
| `--radius-md`    | 8px   | Menus, popups, mobile tabs                              |
| `--radius-lg`    | 12px  | Dialogs                                                 |
| `--radius-xl`    | 16px  | Bottom sheets (`var(--radius-xl) var(--radius-xl) 0 0`) |
| `--radius-pill`  | 999px | Move chips and `app-segmented-control` only             |
| `--radius-round` | 50%   | Circles (round icon buttons)                            |

Radius is in `px` on purpose: corners should not grow with the text.

Widgets, cards and `--highlight` blocks have **no radius**: square shapes are part of the identity. Buttons are rectangles, never pills.

## Typography — `font-size`

| Token               | Value                          | Use                                                                                                                              |
| ------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `--font-size-xs`    | 0.75em                         | Captions, chip labels, fine print                                                                                                |
| `--font-size-sm`    | 0.875em                        | Secondary text, table meta                                                                                                       |
| `--font-size-md`    | 1em                            | Body (usually just inherit — see below)                                                                                          |
| `--font-size-lg`    | 1.125em                        | Emphasized values, mobile section titles                                                                                         |
| `--font-size-xl`    | 1.25em                         | Sub-headings                                                                                                                     |
| `--font-size-2xl`   | 1.5em                          | Headings, large numbers                                                                                                          |
| `--font-size-3xl`   | 1.75em                         | Display numbers, icon glyphs (`.mat-icon`)                                                                                       |
| `--font-size-title` | clamp(12px, 2vh, 18px)         | Widget / header titles                                                                                                           |
| `--font-size-dense` | clamp(0.625em, 0.7vw, 0.875em) | Dense data grids (Type Calc tables). Below 1280px it resolves to `--font-size-md` (the `vw` clamp would hit its floor on phones) |

- **Inherit by default.** Text that should look like body text declares no `font-size`.
- Form controls (`input`, `button`, `select`) do not inherit: use `font-size: inherit`, or `$font-size` / `$font-size-mobile` in the shared input components.
- `em` compounds: `--font-size-sm` inside `--font-size-sm` is 0.77em of the parent's parent. Put the size on the leaf.

## Elevation — `box-shadow`

| Token            | Use                                              |
| ---------------- | ------------------------------------------------ |
| `--shadow-xs`    | Resting widget/card (`app-widget` elevation)     |
| `--shadow-sm`    | Sticky headers, table headers, small floating UI |
| `--shadow-md`    | Tabs, drag previews, hover lift                  |
| `--shadow-lg`    | Dialogs, popovers                                |
| `--shadow-sheet` | Bottom sheets (shadow cast upwards)              |

Shadows separate floating UI from the page. They never create hierarchy inside a screen: emphasis is a `--highlight` block.

## Color

Always reference a token from `themes.css`. Never write `#hex`, `rgb()` or `rgba()` in a component.

**Surfaces & text**

| Token                  | Use                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `--background`         | Page background                                                                                                     |
| `--widget-background`  | Widget / card / panel background                                                                                    |
| `--highlight`          | Selected / emphasized surface (theme color). The default way to emphasize: a solid block, as in the build widget    |
| `--primary`            | Primary actions, active state (theme color)                                                                         |
| `--text`               | Default text                                                                                                        |
| `--text-muted`         | Placeholders, disabled text, hints the user asked for. Never a hierarchy tier: use bold labels instead              |
| `--text-strong`        | Maximum-contrast text                                                                                               |
| `--primary-contrast`   | Text on `--primary`                                                                                                 |
| `--highlight-contrast` | Text on `--highlight`                                                                                               |
| `--surface-hover`      | Hover / header tint on top of any surface                                                                           |
| `--surface-stripe`     | Zebra rows, sub-rows                                                                                                |
| `--scrim`              | Backdrop behind overlays, sheets and popups                                                                         |
| `--item-badge`         | Light disc behind item sprites on the Paste cards, fixed in both themes so dark items stay legible on `--highlight` |

**Lines**

| Token              | Use                                                                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--widget-border`  | Dividers and outlines, visible on both `--background` and `--widget-background`                                                                        |
| `--border-subtle`  | Dividers inside a widget between real sections (tables, dialog footers), never between rows of a list or around groups in a card                       |
| `--input-border`   | Every input outline: custom inputs (`app-input*`) and Material outlined fields                                                                         |
| `--focus-ring`     | Inset focus ring of custom inputs (`inset 0 0 0 1.8px var(--focus-ring)`)                                                                              |
| `--sprite-outline` | Outline of small sprites that sit on a theme surface and vanish in dark mode (the Unown of the Language menu): `transparent` in light, `white` in dark |
| `--toggle-off`     | Handle and track outline of an unselected `mat-slide-toggle` on a `--highlight` surface, where the global handle color (`--highlight`) disappears      |
| `--grid-line`      | Table grid lines                                                                                                                                       |
| `--table-border`   | Outer border of data tables                                                                                                                            |

`--grid-line`, `--surface-hover` and `--surface-stripe` are black with alpha in **both** themes on purpose: they darken whatever surface they sit on, and the data tables sit on tinted surfaces (`--highlight`), where that reads in light and dark alike. Do not switch them to `light-dark()` without checking the tables in dark mode.

**Status**

| Token                                                       | Use                                                               |
| ----------------------------------------------------------- | ----------------------------------------------------------------- |
| `--positive-value` / `--negative-value` / `--neutral-value` | Text of good / bad / neutral numbers (stat boosts, damage deltas) |
| `--hp-reduced-value`                                        | HP that was manually lowered                                      |
| `--hp-bar-high` / `--hp-bar-mid` / `--hp-bar-low`           | Fill of a game HP bar: above 50%, 20% to 50%, below 20%           |
| `--hp-bar-track`                                            | Empty part of a game HP bar                                       |
| `--warning` + `--warning-surface`                           | Non-blocking warnings (duplicate item, unreleased Pokémon)        |
| `--error`                                                   | Validation errors, destructive badges                             |
| `--warn`                                                    | Destructive **buttons** (Material `.warn`)                        |

**Pokémon types**

`--type-<name>` (lowercase: `--type-fire`, `--type-water`, …), one per type, plus `--type-unknown` for `???`. Fixed hues in both themes, sampled from the type icons in `assets/sprites/types/`, so a surface painted with it blends with its icon. Every type-colored surface uses them: type badges (`type-combo-box`), the type segment of the desktop move chips.

**Heat scale** (Type Calc coverage, insight chips). Fixed hues, tinted with `color-mix`:

```scss
background-color: color-mix(in srgb, var(--heat-good) 25%, transparent);
border-color: color-mix(in srgb, var(--heat-bad) 60%, transparent);
```

`--heat-good` (resist) → `--heat-mild` → `--heat-warn` → `--heat-bad` (weak), plus `--heat-immune`.
Use higher percentages for stronger intensity, never a new hue.

`color-mix()` is allowed only here and to derive shades of the theme color (the `pokemon-card` glow). It is never the background of a panel, chip or callout: a surface that needs color is a solid `--highlight` (or `--warning-surface`) block.

Selected `mat-button-toggle` keeps the fixed light gray `#dfdfe2` in both themes on purpose (product decision). Do not switch it to `--highlight`.

## Rules

1. **No literal values** for spacing, radius, font size, shadow or color in component stylesheets. Use a token.
2. **Never reference a variable that does not exist.** `var(--foo)` with an undefined `--foo` silently drops the whole declaration (a `border` disappears, a `color` falls back to inherited). Grep `themes.css` / `styles.scss` before using a name.
3. **No fallbacks** like `var(--error, #d32f2f)`. The fallback hides a missing token. Define the token instead.
4. **Round to the scale.** Designs that ask for 0.3em or 10px take the nearest token. Do not add a token for one element.
5. **New token = new role**, not a new value. Name it by what it is for (`--grid-line`), not how it looks (`--gray-20`). Add it to the right file and to this document in the same change.
6. **Theme-dependent colors** go on `body` in `themes.css` using `light-dark(<light>, <dark>)`. Only `--primary`, `--highlight`, `--highlight-border` vary per theme class.
7. **A token is not a license.** That a token exists does not mean the pattern fits the site. Check the "Defaults to avoid" table in `visual-identity.md`.

## Shared components

Before building a UI piece, check `src/app/shared/`. If the pattern exists there, use it; if a pattern is copied
into a second component, extract it to `shared/` instead of pasting it again.

| Pattern                            | Use                                                                                                                                                                                                                                                                               |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Card / panel with a title          | `<app-widget [title]>`; `centeredHeader` centers the title with a `right-header` control, `stretchContent` lets the content fill a stretched widget                                                                                                                               |
| Mobile screen skeleton             | `<app-mobile-calc-shell>` (see `general.md` → Mobile Screens)                                                                                                                                                                                                                     |
| Bottom-sheet menu of actions       | `<app-action-sheet [title] (closed)>` with `<app-action-sheet-item icon [hint] [dataCy] danger disabled (pressed)>` children                                                                                                                                                      |
| Text / select / autocomplete input | `<app-input>`, `<app-input-select>`, `<app-input-autocomplete>`; `enableClear` shows the clear icon, `emitOnType` (autocomplete) accepts free text, `autocomplete` and `name` set neutral values that keep the browser from guessing the field (e.g. `autocomplete="team-event"`) |
| Pokémon name search                | `<app-pokemon-search-input>`                                                                                                                                                                                                                                                      |
| Copy-to-clipboard                  | `<app-copy-button [value]>`; `value` may be a function returning a promise when the text is loaded on click                                                                                                                                                                       |
| Team member card (Paste style)     | `<app-paste-card [data] [showTera]>`, fed by `buildPasteCards()`                                                                                                                                                                                                                  |
| Pick one of 2–3 modes              | `<app-segmented-control [options] [(value)]>` — see Choice controls below                                                                                                                                                                                                         |
| Close a mobile table / overlay     | `<app-close-table-button data-cy="close-x-table" (click)="close()" />`                                                                                                                                                                                                            |

When two components look the same but render different data (e.g. offensive and defensive coverage tables), keep the markup separate and share the styles through a SCSS partial loaded with `@use` (`@use "pages/type-calc/coverage-table";`). The partial holds only the identical rules; each component keeps the rules whose meaning differs (colors of good/bad, its own class names).

The mobile calc screens share the Pokémon/item field header (`.attacker-header` + `.attacker-actions`) through `@use "shared/mobile-calc-shell/attacker-header";`. A screen whose header differs (Speed Calc bottom padding, the build card inside `app-pokemon-build-mobile`) keeps its own rules instead of overriding the partial.

`app-action-sheet` also holds any content, not only action items: the mobile Teams filters put a title, the filter fields and a footer of buttons inside it. Give a sheet that a screen opens a URL query param (`?filters`), so the back button closes only the sheet.

`app-action-sheet` example (render it under an `@if`, or attach it through a CDK overlay):

```html
@if (menuOpen()) {
<app-action-sheet title="Dragonite" (closed)="closeMenu()">
  <app-action-sheet-item icon="content_copy" dataCy="duplicate-x" [disabled]="!canDuplicate()" [hint]="canDuplicate() ? undefined : 'Team is full'" (pressed)="duplicate()">Duplicate</app-action-sheet-item>
  <app-action-sheet-item icon="delete" danger dataCy="delete-x" (pressed)="delete()">Delete</app-action-sheet-item>
</app-action-sheet>
}
```

The item renders a native `<button>` carrying `data-cy` and `disabled`, so Cypress assertions (`be.disabled`) target it directly.

## Choice controls

Three controls, one role each. Never use one in another's role, and never give the same setting a different control on desktop and mobile.

| Control                        | Role                                                                   | Examples                                  |
| ------------------------------ | ---------------------------------------------------------------------- | ----------------------------------------- |
| `app-segmented-control` (pill) | Switch between 2–3 **modes** that change what the screen or form means | SP/EV, Survive/KO, Champions/National Dex |
| `mat-button-toggle-group`      | Dense **grids** of options (field conditions, roll level, hit count)   | Field widget, Roll Level, multi-hit       |
| `mat-slide-toggle`             | A single **on/off** flag                                               | Order by Damage, Best Move, all abilities |

```html
<app-segmented-control ariaLabel="Stat point unit" data-cy="sps-evs-toggle" [options]="pointsModeOptions" [value]="store.useSpsMode()" (valueChange)="setSpsMode($event)" />
```

```ts
readonly pointsModeOptions: SegmentedOption<boolean>[] = [
  { value: true, label: "SP", dataCy: "points-mode-sp" },
  { value: false, label: "EV", dataCy: "points-mode-ev" }
]
```

- Each option button carries its `dataCy`, the `selected` class and `aria-pressed`. Put the group `data-cy` on the host.
- `surface="widget"` when the control sits directly on the page background (the default track is `--background`, invisible there).
- `dense` shrinks the option padding for tight rows (e.g. next to a button on mobile).
- A width-reserving copy (layout spacer) takes `inert` and options **without** `dataCy`, or Cypress finds two matches.
- `valueChange` fires only when the value actually changes.

## Allowed exceptions

- `px` for hairlines: `1px` / `2px` borders and 1–2px internal nudges in the shared inputs.
- `px` for icon glyph sizes (`.material-icons`, `mat-icon` overrides).
- `16px` on text inputs that must not trigger iOS zoom.
- `rem` in the `how-to-use` pages (content pages sized on the root font).
- Text-outline shadows on type badges (`type-combo-box`) and Material override maps in `styles.scss`.
- Fixed `white` text on type badges (`type-combo-box`): the badge colors are fixed type hues, not theme surfaces.
- `form-toggle-button`: the black outline around the form icon (same role as the type-badge text outline) and the translucent white disc behind it, which sits on the Pokémon sprite, not on a theme surface.
- Mobile type badges in `pokemon-build-mobile`: `calc(var(--control-height) - 2px)`, 2px shorter than the select beside them so the white badge border does not look taller than the gray input border.
- `hp-badge` `filter: drop-shadow(...)`: a `filter` cannot take the `box-shadow` tokens.
- Unown of the Language menu: 1px `drop-shadow` outline in `--sprite-outline` (same technique as `form-toggle-button`).
- Glow of the selected `pokemon-card`: `color-mix()` of `--primary` with `white` / `black` derives shades of the theme color, not a new hue.
- `donut-graphic`: the unfilled track keeps the fixed light gray `#e6e6e6` in both themes on purpose (product decision, like the selected `mat-button-toggle`). `font-size` inside the SVG is in viewBox units, and `var(--donut-size, 120px)` is the default of the component's size API, not a missing token.
- `not-found-page` keeps `banette.jpg`, whose white background shows as a rounded tile in dark mode.
