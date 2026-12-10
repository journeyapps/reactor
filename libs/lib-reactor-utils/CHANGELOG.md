# @journeyapps/reactor-lib-utils

## 2.1.0

### Minor Changes

- b6b06d1: **Date and time pickers**

  - Edit hours and minutes in separate 24-hour fields. Use the arrow keys to step through values or paste a time such as `09:45`.
  - The picker shows the active time zone and previews the selected value before you apply it.
  - Choose **Today** to jump to the current date in the picker’s time zone while keeping the selected time.
  - Invalid times disable **Apply**. Pressing Enter respects the button’s current state and submits the latest valid edit.
  - Pass `timeZone` to the picker or `computeDateTimeParts` to use a specific zone for editing or formatting.
  - Time-only labels now omit the date when using the **Local** format.
  - Use the exported `TimeInputWidget` to embed the segmented time control directly.

  **Monaco editor preferences**

  - **Minimap** can be off, visible on hover, or always visible.
  - **Word wrap** wraps long lines to fit the editor pane.
  - **Show whitespace** can mark spaces and tabs throughout the file, in selected text, or nowhere.
  - **Sticky scroll** pins enclosing scopes as you scroll. The toggle updates open editors and applies to side-by-side diff editors.

  **Settings navigation**

  - Modules can use the exported `SettingsCategory` enum to place preferences in a built-in category.
  - Browse categories in a sidebar on wide panels or a dropdown on narrow panels. Searching returns matches across categories.
  - Find interface and code themes under **Appearance**, and Vim keybindings under **Code editor**.
  - Removed the obsolete `ShowChangelogSetting` export. Modules that imported it should remove the import and any startup checks that used it.

  **Workspace layout**

  - **Restore open panels on startup** is enabled by default. Turn it off to start built-in workspaces with their default panels. Custom workspaces retain their saved layouts.
  - Opening coupled panels keeps already-open partners in their panes and prefers a neighboring pane for a new partner.
  - When coupled panels already share a pane, reopening them preserves the selected partner. If another tab is active, the first requested partner becomes selected.

## 2.0.18

### Patch Changes

- ce12daa: - [feature] Add floating image previews with zoom controls, cursor-centered wheel zoom, drag-to-pan, touch pinch, and resize-aware fit mode.
  - [feature] Export reusable `usePanZoom`, `usePanZoomGestures`, `useSizeObserver`, and `useDelay` hooks, with shared size observation and gesture and timer cleanup on unmount.
  - [fix] Restore Jimp image previews by correcting browser bundle resolution, respect both preview dimensions, and reuse previews by size.
  - [fix] Match uploaded media by MIME type first, with trimmed, case-insensitive extension matching as a fallback.
  - [fix] Preserve command palette click coordinates when executing actions and center keyboard-triggered comboboxes in the viewport.
  - [enhancement] Add configurable tooltip delays with a 500 ms default for buttons, and reuse delayed-callback handling across tooltips, copy feedback, loading indicators, drag-exit detection, and long-press gestures.
  - [dependencies] Update Reactor dependencies, including cronstrue and slick-carousel, builder dependencies including Babel and Webpack, and development dependencies across Reactor, the builder, data layer, and utilities.

## 2.0.17

### Patch Changes

- 93dc52c: Explicitly include compiled JavaScript, TypeScript declarations, and runtime assets in published packages. This fixes missing build files when packing with pnpm 12.

## 2.0.16

### Patch Changes

- d941ef6: Use the public @journeyapps common packages in dependency declarations, imports, and shared bundle externals.

## 2.0.15

### Patch Changes

- 80649dd: Publish Reactor packages under the `@journeyapps` scope after moving the repository to the JourneyApps GitHub organization.

## 2.0.14

### Patch Changes

- 242f14d: Standardize imported TypeScript helpers and declare `tslib` as a runtime dependency wherever emitted JavaScript imports it.

## 2.0.13

### Patch Changes

- a824777: Update package dependencies, including support for MobX 7.

## 2.0.12

### Patch Changes

- 8cdce7d: Give each Reactor module its own hierarchical logger and replace the module lifecycle's raw IOC argument with distinct `ReactorModuleRegisterEvent` and `ReactorModuleInitEvent` values. Only the registration event exposes `registerStore()`, which registers a store through `System` and gives it a child of the module logger. Registered stores are initialized exactly once before module initialization begins.

  Replace explicit Editor store registration and initialization with the module-managed lifecycle.

  Split serializer behavior into `AbstractPersistedStore`; `AbstractStore` now contains only common store lifecycle, logging, readiness, and controls.

  Move all Reactor, Editor, and demo stores onto the shared store lifecycle and add hierarchical logging for registration, initialization, persistence, and key store operations.

  Add a `LoggerStore` registry with inherited INFO-level defaults and persisted per-logger overrides. A new Reactor debug module provides a searchable logging panel exposing the module, store, and action logger tree with effective levels, explicit inheritance controls, global level selection, isolation, and reset.

  Route Reactor, Editor, utility, data-layer, and Node server diagnostics through structured loggers with operationally meaningful levels and contextual payloads. Direct console output remains only where the console is the CLI interface or part of displayed example code.

## 2.0.11

### Patch Changes

- ad662fe: Modernize Reactor workspaces and module packaging.

  - Add the mobile Reactor shell, viewport-aware workspace rendering, workspace groups, and updated tab/header/workspace navigation APIs.
  - Export JSON path helpers from `module-editor` for locating Monaco JSON AST nodes by path.
  - Remove built-in server PWA/mobile middleware so apps can own static PWA assets and mobile routing themselves.
  - Make module builds fail when webpack reports errors, restore Terser minification compatibility, and move pnpm override maintenance into `pnpm-workspace.yaml`.
  - Declare missing direct dependencies, remove stale `@types/uuid` packages, and pin transitive dependency overrides for pnpm 11 compatibility.

## 2.0.10

### Patch Changes

- e7adc06: Bump deps

## 2.0.9

### Patch Changes

- abd47fc: package bumps

## 2.0.8

### Patch Changes

- 2bea4b2: Bump all dependenciess

## 2.0.7

### Patch Changes

- e6ff8ce: Bump all dependencies

## 2.0.6

### Patch Changes

- b691ff0: Fix issues with module-editor due to new monaco changes

## 2.0.5

### Patch Changes

- 2b3fd96: Bump all dependencies

## 2.0.4

### Patch Changes

- 1bd2ef3: Bump all dependencies

## 2.0.3

### Patch Changes

- cb8db2f: - bump all dependencies
  - fix an issue where workspace constraint system may activate on an empty model causing an error
  - improve theme colors for table row buttons
  - update column display type to accept JSX.Element

## 2.0.2

### Patch Changes

- 4596785: Bump all dependencies

## 2.0.1

### Patch Changes

- f4006d1: Bumped dependencies

## 2.0.0

### Major Changes

- d38098f: Move out common libs to JourneyApps labs common
