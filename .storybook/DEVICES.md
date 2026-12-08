# Responsive preview

The manager toolbar replaces Storybook 10's viewport picker with Desktop / Tablet / Mobile.
It writes only the native `viewport` global; Storybook owns the actual iframe dimensions,
URL state and persistence between stories. Args, Controls, Actions and decorators are unchanged.
Desktop (1280px) is the initial default. Tablet is 768px; Mobile is 375px.
The preview is not scaled to fit: use horizontal scrolling if the workspace is narrower.
The toolbar follows the Storybook manager theme. Tab + Enter/Space operate its buttons.

## Add a device

Add a preset to `devices.ts`: name, CSS width, height, device type (`desktop`, `tablet`, `mobile`).
The toolbar generates a segment for each preset and uses the icon for its device type.
These widths are preview presets, **not** new DS breakpoints.

## Adaptive components

CSS media queries and existing matchMedia hooks observe the real iframe viewport.
No global device-to-prop mapper or forced component replacement is installed.
Keep breakpoints in the component: Grid already uses 600 / 960 / 1280 / 1920px;
Sidebar has its own `SIDEBAR_ADAPTIVE_BREAKPOINT` and `useIsAdaptive` hook.
Do not replace those with the preview preset widths.

For separate desktop/mobile implementations, render the existing adaptive wrapper in
the story. If none exists, compose the two implementations in a component-owned wrapper
using its existing responsive hook, not a check of Storybook globals. Viewport presets
alone cannot add missing Bottom Sheet, Action Sheet or Mobile Card List implementations.
Explicit density props or fixed-width story wrappers can intentionally prevent adaptation.

For a fixed test scenario use Storybook's native story `globals.viewport` lock;
the segments are disabled for locked or viewport-disabled stories. Docs retain native
Storybook behavior (no global Canvas toolbar or forced resizing of inline documentation).

## Demo

`Mobile Kit / Responsive / Stories / Адаптивная сетка` uses DS Grid's own responsive
sizes (xs=12, sm=6, md=4), producing 1 / 2 / 3 columns. Change the label in Controls
and click a card button, then switch devices: both label and click count should remain.

## Verification

Run `node script/checkDeviceToolbar.mjs` against the running Storybook. If the matching
Playwright browser is unavailable, point `CHROMIUM_PATH` at an already installed Chromium.
Also run `tsc --noEmit`, `tsc -p .storybook/tsconfig.json`, and ESLint with `--no-ignore`
for the new story (the repository ignores stories by default).

Verified locally: native iframe widths, 3/2/1 columns, active segments, centered Canvas,
220ms width transition, no scale transform, zero demo document overflow, Controls/Args
and component state preservation, keyboard Space activation, story navigation, Docs,
light/dark themes and PT Root UI 400/500/700. Body contrast: 15.66:1 light, 8.41:1 dark.

MCP validation (`project-files`) checkedFiles: `.storybook/DeviceToolbar.tsx`, `devices.ts`,
`manager.ts`, `preview.tsx`, `storybookTheme.js`, `script/checkDeviceToolbar.mjs`,
`src/components/Grid/index.tsx`, `Grid/types.ts`, and `Responsive.example.tsx` (not indexed as a story).
Its diagnostics include `incomplete-environment` (Storybook and other dependency types
are absent on the validation server) and resulting TypeScript/import diagnostics for
the partial dependency graph; it is **not** a passing full-project validation.
Both actual local project TypeScript checks pass with installed dependencies.
MCP notChecked: HTML, SCSS layout/runtime, complete dependency graph and prose rules;
SCSS layout and runtime were checked by the browser test instead.
The demo is an isolated component example, not a new application page.
Full DS test suite, production Storybook build, screen-reader testing and every existing
component's responsive behavior were not run as part of this toolbar change.
