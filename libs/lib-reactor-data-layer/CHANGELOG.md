# @journeyapps/reactor-lib-data-layer

## 1.0.20

### Patch Changes

- Updated dependencies [b6b06d1]
  - @journeyapps/reactor-lib-utils@2.1.0
  - @journeyapps/reactor-lib-search@1.0.20

## 1.0.19

### Patch Changes

- ce12daa: - [feature] Add floating image previews with zoom controls, cursor-centered wheel zoom, drag-to-pan, touch pinch, and resize-aware fit mode.
  - [feature] Export reusable `usePanZoom`, `usePanZoomGestures`, `useSizeObserver`, and `useDelay` hooks, with shared size observation and gesture and timer cleanup on unmount.
  - [fix] Restore Jimp image previews by correcting browser bundle resolution, respect both preview dimensions, and reuse previews by size.
  - [fix] Match uploaded media by MIME type first, with trimmed, case-insensitive extension matching as a fallback.
  - [fix] Preserve command palette click coordinates when executing actions and center keyboard-triggered comboboxes in the viewport.
  - [enhancement] Add configurable tooltip delays with a 500 ms default for buttons, and reuse delayed-callback handling across tooltips, copy feedback, loading indicators, drag-exit detection, and long-press gestures.
  - [dependencies] Update Reactor dependencies, including cronstrue and slick-carousel, builder dependencies including Babel and Webpack, and development dependencies across Reactor, the builder, data layer, and utilities.
- Updated dependencies [ce12daa]
  - @journeyapps/reactor-lib-utils@2.0.18
  - @journeyapps/reactor-lib-search@1.0.19

## 1.0.18

### Patch Changes

- 93dc52c: Explicitly include compiled JavaScript, TypeScript declarations, and runtime assets in published packages. This fixes missing build files when packing with pnpm 12.
- Updated dependencies [93dc52c]
  - @journeyapps/reactor-lib-search@1.0.18
  - @journeyapps/reactor-lib-utils@2.0.17

## 1.0.17

### Patch Changes

- d941ef6: Use the public @journeyapps common packages in dependency declarations, imports, and shared bundle externals.
- Updated dependencies [d941ef6]
  - @journeyapps/reactor-lib-search@1.0.17
  - @journeyapps/reactor-lib-utils@2.0.16

## 1.0.16

### Patch Changes

- 80649dd: Publish Reactor packages under the `@journeyapps` scope after moving the repository to the JourneyApps GitHub organization.
- Updated dependencies [80649dd]
  - @journeyapps/reactor-lib-search@1.0.16
  - @journeyapps/reactor-lib-utils@2.0.15

## 1.0.15

### Patch Changes

- 242f14d: Standardize imported TypeScript helpers and declare `tslib` as a runtime dependency wherever emitted JavaScript imports it.
- Updated dependencies [242f14d]
  - @journeyapps/reactor-lib-search@1.0.15
  - @journeyapps/reactor-lib-utils@2.0.14

## 1.0.14

### Patch Changes

- a824777: Update package dependencies, including support for MobX 7.
- Updated dependencies [a824777]
  - @journeyapps-labs/lib-reactor-search@1.0.14
  - @journeyapps-labs/lib-reactor-utils@2.0.13

## 1.0.13

### Patch Changes

- 8cdce7d: Give each Reactor module its own hierarchical logger and replace the module lifecycle's raw IOC argument with distinct `ReactorModuleRegisterEvent` and `ReactorModuleInitEvent` values. Only the registration event exposes `registerStore()`, which registers a store through `System` and gives it a child of the module logger. Registered stores are initialized exactly once before module initialization begins.

  Replace explicit Editor store registration and initialization with the module-managed lifecycle.

  Split serializer behavior into `AbstractPersistedStore`; `AbstractStore` now contains only common store lifecycle, logging, readiness, and controls.

  Move all Reactor, Editor, and demo stores onto the shared store lifecycle and add hierarchical logging for registration, initialization, persistence, and key store operations.

  Add a `LoggerStore` registry with inherited INFO-level defaults and persisted per-logger overrides. A new Reactor debug module provides a searchable logging panel exposing the module, store, and action logger tree with effective levels, explicit inheritance controls, global level selection, isolation, and reset.

  Route Reactor, Editor, utility, data-layer, and Node server diagnostics through structured loggers with operationally meaningful levels and contextual payloads. Direct console output remains only where the console is the CLI interface or part of displayed example code.

- Updated dependencies [8cdce7d]
  - @journeyapps-labs/lib-reactor-utils@2.0.12
  - @journeyapps-labs/lib-reactor-search@1.0.13

## 1.0.12

### Patch Changes

- ad662fe: Modernize Reactor workspaces and module packaging.

  - Add the mobile Reactor shell, viewport-aware workspace rendering, workspace groups, and updated tab/header/workspace navigation APIs.
  - Export JSON path helpers from `module-editor` for locating Monaco JSON AST nodes by path.
  - Remove built-in server PWA/mobile middleware so apps can own static PWA assets and mobile routing themselves.
  - Make module builds fail when webpack reports errors, restore Terser minification compatibility, and move pnpm override maintenance into `pnpm-workspace.yaml`.
  - Declare missing direct dependencies, remove stale `@types/uuid` packages, and pin transitive dependency overrides for pnpm 11 compatibility.

- Updated dependencies [ad662fe]
  - @journeyapps-labs/lib-reactor-search@1.0.12
  - @journeyapps-labs/lib-reactor-utils@2.0.11

## 1.0.11

### Patch Changes

- e7adc06: Bump deps
- Updated dependencies [e7adc06]
  - @journeyapps-labs/lib-reactor-utils@2.0.10
  - @journeyapps-labs/lib-reactor-search@1.0.11

## 1.0.10

### Patch Changes

- abd47fc: package bumps
- Updated dependencies [abd47fc]
  - @journeyapps-labs/lib-reactor-utils@2.0.9
  - @journeyapps-labs/lib-reactor-search@1.0.10

## 1.0.9

### Patch Changes

- Updated dependencies [2bea4b2]
  - @journeyapps-labs/lib-reactor-utils@2.0.8
  - @journeyapps-labs/lib-reactor-search@1.0.9

## 1.0.8

### Patch Changes

- e6ff8ce: Bump all dependencies
- Updated dependencies [e6ff8ce]
  - @journeyapps-labs/lib-reactor-utils@2.0.7
  - @journeyapps-labs/lib-reactor-search@1.0.8

## 1.0.7

### Patch Changes

- b691ff0: Fix issues with module-editor due to new monaco changes
- Updated dependencies [b691ff0]
  - @journeyapps-labs/lib-reactor-utils@2.0.6
  - @journeyapps-labs/lib-reactor-search@1.0.7

## 1.0.6

### Patch Changes

- 2b3fd96: Bump all dependencies
- Updated dependencies [2b3fd96]
  - @journeyapps-labs/lib-reactor-utils@2.0.5
  - @journeyapps-labs/lib-reactor-search@1.0.6

## 1.0.5

### Patch Changes

- 1bd2ef3: Bump all dependencies
- Updated dependencies [1bd2ef3]
  - @journeyapps-labs/lib-reactor-search@1.0.5
  - @journeyapps-labs/lib-reactor-utils@2.0.4

## 1.0.4

### Patch Changes

- Updated dependencies [cb8db2f]
  - @journeyapps-labs/lib-reactor-utils@2.0.3
  - @journeyapps-labs/lib-reactor-search@1.0.4

## 1.0.3

### Patch Changes

- Updated dependencies [4596785]
  - @journeyapps-labs/lib-reactor-utils@2.0.2
  - @journeyapps-labs/lib-reactor-search@1.0.3

## 1.0.2

### Patch Changes

- Updated dependencies [f4006d1]
  - @journeyapps-labs/lib-reactor-utils@2.0.1
  - @journeyapps-labs/lib-reactor-search@1.0.2

## 1.0.1

### Patch Changes

- d38098f: Use common labs libs
- Updated dependencies [d38098f]
- Updated dependencies [d38098f]
  - @journeyapps-labs/lib-reactor-search@1.0.1
  - @journeyapps-labs/lib-reactor-utils@2.0.0
