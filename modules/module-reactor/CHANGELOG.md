# @journeyapps/reactor-mod

## 9.1.0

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

### Patch Changes

- Updated dependencies [b6b06d1]
  - @journeyapps/reactor-lib-utils@2.1.0
  - @journeyapps/reactor-lib-data-layer@1.0.20
  - @journeyapps/reactor-lib-search@1.0.20

## 9.0.0

### Major Changes

- 01f5bee: Table row callbacks now receive a single event object. Migrate existing table context menus from `onContextMenu={(position, row) => ...}` to `onContextMenu={({ position, row }) => ...}`.

  Use `onRowDoubleClick={({ row, cell, position }) => ...}` to handle a double-click. Both callbacks provide viewport coordinates in `position` and the originating cell's column and raw value in `cell`.

## 8.3.1

### Patch Changes

- 4a82e16: Made the label prop and rendering optional for InputContainerWidget and FormInput.

## 8.3.0

### Minor Changes

- ce12daa: - [feature] Add floating image previews with zoom controls, cursor-centered wheel zoom, drag-to-pan, touch pinch, and resize-aware fit mode.
  - [feature] Export reusable `usePanZoom`, `usePanZoomGestures`, `useSizeObserver`, and `useDelay` hooks, with shared size observation and gesture and timer cleanup on unmount.
  - [fix] Restore Jimp image previews by correcting browser bundle resolution, respect both preview dimensions, and reuse previews by size.
  - [fix] Match uploaded media by MIME type first, with trimmed, case-insensitive extension matching as a fallback.
  - [fix] Preserve command palette click coordinates when executing actions and center keyboard-triggered comboboxes in the viewport.
  - [enhancement] Add configurable tooltip delays with a 500 ms default for buttons, and reuse delayed-callback handling across tooltips, copy feedback, loading indicators, drag-exit detection, and long-press gestures.
  - [dependencies] Update Reactor dependencies, including cronstrue and slick-carousel, builder dependencies including Babel and Webpack, and development dependencies across Reactor, the builder, data layer, and utilities.

### Patch Changes

- Updated dependencies [ce12daa]
  - @journeyapps/reactor-lib-data-layer@1.0.19
  - @journeyapps/reactor-lib-utils@2.0.18
  - @journeyapps/reactor-lib-search@1.0.19

## 8.2.0

### Minor Changes

- ec60ac0: Unify required-field and nested-form checks under isValid(). Required text and selection fields reject blank values, required collections reject empty values, and hidden fields do not block validation. Preserve false and zero as supplied values.

  Validate initial text values and validator updates, avoid invoking text validators on missing values, and validate supplied optional numbers against numeric bounds. Notify form consumers when visibility or nested validation changes.

  Display plain muted, italic text instead of a button when no select options exist. Show Select a value when options are available but no value is selected.

  Keep form.errors() consistent with visible nested validity, refresh validation after collection membership changes, synchronize existing keyed entries including falsy values, and display validation messages for collection rows.

  Use a readable coral failure color in the Reactor theme for required-field messages and other error indicators.

### Patch Changes

- 1c31a98: Update React and React DOM to 19.3.0 with matching TypeScript definitions. Update cronstrue in Reactor core and JSZip in the editor module.

## 8.1.7

### Patch Changes

- 70a6ef7: Dismiss forced tooltips when their feedback ends and the pointer has already left the trigger.
- 70a6ef7: Export EmptyTableWidget and display the empty state inside the base table border, including searchable and multiselect tables.

  Avoid doubling the border between the table header and the first group row.

## 8.1.6

### Patch Changes

- 93dc52c: Explicitly include compiled JavaScript, TypeScript declarations, and runtime assets in published packages. This fixes missing build files when packing with pnpm 12.
- Updated dependencies [93dc52c]
  - @journeyapps/reactor-lib-data-layer@1.0.18
  - @journeyapps/reactor-lib-search@1.0.18
  - @journeyapps/reactor-lib-utils@2.0.17

## 8.1.5

### Patch Changes

- d941ef6: Use the public @journeyapps common packages in dependency declarations, imports, and shared bundle externals.
- Updated dependencies [d941ef6]
  - @journeyapps/reactor-lib-data-layer@1.0.17
  - @journeyapps/reactor-lib-search@1.0.17
  - @journeyapps/reactor-lib-utils@2.0.16

## 8.1.4

### Patch Changes

- 80649dd: Publish Reactor packages under the `@journeyapps` scope after moving the repository to the JourneyApps GitHub organization.
- Updated dependencies [80649dd]
  - @journeyapps/reactor-lib-data-layer@1.0.16
  - @journeyapps/reactor-lib-search@1.0.16
  - @journeyapps/reactor-lib-utils@2.0.15

## 8.1.3

### Patch Changes

- d84d25d: - Restore entity dragging from the command palette.
  - Surface search-result loading in search-backed combo boxes, with customizable initial and subsequent-page messages and themed progress feedback.
  - Correct entity-tree leaf alignment and button tooltips.
  - Provide appropriate close and workspace-docking actions for floating windows.
  - Repaint workspace chrome when side toolbars are shown or hidden.
  - Document the new interaction and tree APIs, with an initial guide for people using Reactor applications.
- Updated dependencies [242f14d]
  - @journeyapps/reactor-lib-data-layer@1.0.15
  - @journeyapps/reactor-lib-search@1.0.15
  - @journeyapps/reactor-lib-utils@2.0.14

## 8.1.2

### Patch Changes

- a824777: Update package dependencies, including support for MobX 7.
- Updated dependencies [a824777]
  - @journeyapps-labs/lib-reactor-data-layer@1.0.14
  - @journeyapps-labs/lib-reactor-search@1.0.14
  - @journeyapps-labs/lib-reactor-utils@2.0.13

## 8.1.1

### Patch Changes

- d757f3f: Apply updated user-setting defaults before initialization and share default/reset behavior across value-backed settings.

## 8.1.0

### Minor Changes

- 9f3ac40: Add deferred action validation so parameterized actions can resolve their inputs before final validation. Entity action context now flows through right-click menus and command-palette entity resolution, where unavailable candidates are validated live and disabled with validation metadata. Actions now support searchable full-name aliases and tags in the command palette, with discovery tags inferred from action behavior. Nested comboboxes now search flattened leaf items with breadcrumb labels while preserving hierarchical browsing when the query is empty.

  Allow deployments to configure the default Reactor root log level with the module-declared `REACTOR_LOG_LEVEL` environment variable. Reactor server modules now fail at startup when a declared public environment variable is missing, and the server/environment workflow is documented.

  Expand the Reactor developer documentation with dedicated subsystem guides for actions, entities, search and selection, controls, forms, settings and persistence, themes, workspaces, UI, and debugging. Built-in and demo actions now expose semantic tags in action entity presenters.

## 8.0.0

### Major Changes

- 8cdce7d: Give each Reactor module its own hierarchical logger and replace the module lifecycle's raw IOC argument with distinct `ReactorModuleRegisterEvent` and `ReactorModuleInitEvent` values. Only the registration event exposes `registerStore()`, which registers a store through `System` and gives it a child of the module logger. Registered stores are initialized exactly once before module initialization begins.

  Replace explicit Editor store registration and initialization with the module-managed lifecycle.

  Split serializer behavior into `AbstractPersistedStore`; `AbstractStore` now contains only common store lifecycle, logging, readiness, and controls.

  Move all Reactor, Editor, and demo stores onto the shared store lifecycle and add hierarchical logging for registration, initialization, persistence, and key store operations.

  Add a `LoggerStore` registry with inherited INFO-level defaults and persisted per-logger overrides. A new Reactor debug module provides a searchable logging panel exposing the module, store, and action logger tree with effective levels, explicit inheritance controls, global level selection, isolation, and reset.

  Route Reactor, Editor, utility, data-layer, and Node server diagnostics through structured loggers with operationally meaningful levels and contextual payloads. Direct console output remains only where the console is the CLI interface or part of displayed example code.

### Patch Changes

- Updated dependencies [8cdce7d]
  - @journeyapps-labs/lib-reactor-utils@2.0.12
  - @journeyapps-labs/lib-reactor-data-layer@1.0.13
  - @journeyapps-labs/lib-reactor-search@1.0.13

## 7.0.0

### Major Changes

- d03a9f4: Simplify action validation and make it event-aware.

  - Remove `ActionValidatorContext`, `generateValidationContext()`, and `validatePassively()`.
  - Add `Action.validate(event)`, which combines validator results directly and passes the action event to each validator.
  - Pass bound event data through button, control, combo-box, curried-action, and execution-preflight validation.
  - Replace validation contexts attached to buttons with lightweight validation functions.
  - Rename the `DISALLOWED` validation state to `HIDDEN`, reflecting its UI behavior.
  - Rename `PassiveActionValidationState` to `ActionValidationState`.
  - Add `PENDING` and remediable `BLOCKED` states. Blocked results may provide an `onActivate` callback and a generic visual indicator.
  - Ensure direct panel, floating, and toolbar buttons omit themselves when validation returns `HIDDEN`.
  - Remove the `representAsButton(extraData, validate)` compatibility flag and the redundant `ActionButtonWidget`; standard button widgets now own validation rendering.
  - Evaluate button validation on the initial render and retain one reactive subscription when the validator function changes.
  - Align buttons, search fields, and form controls through a shared size-aware control radius while retaining the softer card and surface radius.
  - Add modeled placeholders to text, textarea, and number inputs, default placeholders to the input label, and improve Reactor Dark error-text contrast.
  - Remove validator busy/listener state, plan-specific disabled reasons, plan notifications, and plan theme values from Reactor.
  - Replace `processCallbackWithValidation()` with the generic `activateWithValidation()` helper.
  - Consolidate the inline validator classes into an event-aware `InlineActionValidator`.
  - Rename the shared tree badge foreground property from `iconColor` to `foreground` so validation indicators and tree badges use the same presentation shape.

  Consumers should replace `action.generateValidationContext().validate()` with `action.validate(event)` and `action.validatePassively()` with `action.validate(event).type`.
  Plan integrations should return `BLOCKED` with an `onActivate` callback instead of using Reactor plan-specific disabled reasons.

### Minor Changes

- 28cbbab: Add shared sizing and anchored-overlay systems, extend the workspace and card APIs, and improve Reactor's desktop and mobile UI.

  ### New APIs
  - Add `Size`, `ReactorSizeProvider`, `useReactorSize`, `size`, and `getReactorBorderRadius`. Components resolve their size from an explicit `size` prop, the nearest provider, or a viewport-aware default (`SMALL` on desktop and `MEDIUM` on mobile). The `size` helper maps `[small, medium, large]` values without repeated conditional styling. Cards, forms, inputs, selects, text areas, switches, checkboxes, search, tables, tabs, metadata, and panel buttons now participate in this sizing system.
  - Add `AnchoredOverlayRecord`, `AnchoredOverlayStore`, `AnchoredOverlayPlacement`, `AnchoredOverlayLayer`, and `useAnchoredOverlay`. Records own their `update()` and `hide()` lifecycle, while the store tracks active records. Overlays can be anchored to an element, placed automatically or on a requested side, configured as click-through, grouped by source, and automatically repositioned when their anchor resizes, scrolls, or moves.
  - Add `ReactorTooltipWidget`, backed by anchored overlays, and migrate Reactor's built-in tooltips and guide callouts away from `balloon-css`. Tooltips now use Reactor theme tokens and remain correctly positioned inside layered and scrollable interfaces.
  - Add `MarkdownWidget` for consistently themed, size-aware Markdown content with external links opened in a new tab.
  - Add `hideError` and `size` to `FormInputOptions`, allowing nested controls to own validation-message rendering without clearing the input's invalid state.
  - Add per-entity card actions through `EntityCardsPresenterComponentOptions.btns`. `EntityCardsPresenterContext.renderCard()` also provides a customization point for replacing the default card renderer.
  - Action button representations now keep a live validation context. `ActionButtonWidget.render` receives that validator as its second argument, so custom action renderers can share Reactor's dynamic enabled and disabled state.

  ### Workspaces and panels
  - Add serializable `immutable` workspaces and workspace groups. Immutable workspaces cannot be renamed, cloned, deleted, regrouped, reset, or replaced through import; their layout stays locked while existing panels can still be activated and new content opens in floating windows.
  - Simple and advanced workspace generator callbacks are now independently optional and may return `null` or `undefined`, allowing modules to support only the layout modes they can generate.
  - Add maximize and restore state to `ReactorWindowModel`. Floating windows now expose maximize and restore title-bar actions and toggle that state when their title is double-clicked.
  - Replace the panel factory `fullscreen` option with `renderTitlebar`. Setting `renderTitlebar: false` hides the panel title bar consistently in tab, floating-window, and mobile panel presentations.

  ### UI and behavior
  - Rework mobile dialogs as bottom-aligned panels with a backdrop, bounded height, internal scrolling, and safer event handling.
  - Make card actions visible on hover on desktop and persistently visible on mobile, prevent action clicks from triggering the card, and propagate responsive sizing through card content.
  - Improve sizing, spacing, borders, hover and selected states, overflow behavior, and mobile presentation across guides, cards, tables, forms, headers, tabs, trees, trays, surfaces, metadata, and workspace controls.

## 6.2.1

### Patch Changes

- 214a4c7: Small fix where entity deserialization was too stateful and ended up with sync issues

## 6.2.0

### Minor Changes

- 7138a52: Add tree metadata and tag presentation controls:

  - Add `TagDisplayMode` and `MetadataDisplayMode` options for tree presenters, including compact badge rendering, pill rendering, and responsive overflow handling.
  - Render entity tags and metadata directly in tree nodes, including nested descendants, with configurable tag limits and an overflow menu.
  - Add metadata-label grouping options alongside existing tree grouping modes.
  - Add the fragment-aware `useTheme(fragment?)` hook, defaulting to Reactor's theme fragment.

  Improve Reactor interface polish:

  - Constrain desktop dialogs to the viewport and use Reactor scrollbars for overflow content.
  - Improve mobile panel navigation, toolbar visibility, controls, and compact tree detail rendering.
  - Improve theme-driven tree badge, overflow, and scrollbar colors.

## 6.1.2

### Patch Changes

- a454696: small api fixes

## 6.1.1

### Patch Changes

- 3af4a4e: Fix issues with the workspace system by using the latest projectstorm react-workspaces packages

## 6.1.0

### Minor Changes

- 6a9a58d: Add preferred entity handlers and an `EntityHandlerBank` for resolving a default handler.

  Pass the builder's webpack instance to module webpack configuration functions, so custom configurations can share the compiler instance used for builds.

## 6.0.0

### Major Changes

- 1671610: Improve Reactor's desktop and mobile application experience.

  - Add a shared selected-state surface primitive so card-based UI can opt into consistent selected styling through theme tokens.
  - Add viewport-aware mobile workspace chrome, mobile navigation, long-press context menus, and touch-safe context menu triggers for cards, trees, tables, tabs, pills, toolbars, headers, and panel titles.
  - Rework mobile combo and context menu presentation into screen-aware sheets with backdrop treatment, close affordances, larger touch-friendly text, and mobile-only click suppression for synthetic long-press follow-up events.
  - Improve simple entity search behavior on mobile by hiding unnecessary search fields when the result set is already available locally.
  - Expand the demo and README screenshots to better show Reactor as a full application framework across desktop and mobile modes.

- ad662fe: Modernize Reactor workspaces and module packaging.

  - Add the mobile Reactor shell, viewport-aware workspace rendering, workspace groups, and updated tab/header/workspace navigation APIs.
  - Export JSON path helpers from `module-editor` for locating Monaco JSON AST nodes by path.
  - Remove built-in server PWA/mobile middleware so apps can own static PWA assets and mobile routing themselves.
  - Make module builds fail when webpack reports errors, restore Terser minification compatibility, and move pnpm override maintenance into `pnpm-workspace.yaml`.
  - Declare missing direct dependencies, remove stale `@types/uuid` packages, and pin transitive dependency overrides for pnpm 11 compatibility.

### Patch Changes

- Updated dependencies [ad662fe]
  - @journeyapps-labs/lib-reactor-data-layer@1.0.12
  - @journeyapps-labs/lib-reactor-search@1.0.12
  - @journeyapps-labs/lib-reactor-utils@2.0.11

## 5.6.0

### Minor Changes

- 5088953: Allow adding additional items to `showContextMenuForEntity`

## 5.5.0

### Minor Changes

- dfaf01d: Add multi-select table support with controlled selected row keys, searchable multi-select tables, and theme-based selected row styling.

## 5.4.0

### Minor Changes

- e7adc06: Export missing settings

### Patch Changes

- e7adc06: Bump deps
- Updated dependencies [e7adc06]
  - @journeyapps-labs/lib-reactor-utils@2.0.10
  - @journeyapps-labs/lib-reactor-search@1.0.11

## 5.3.1

### Patch Changes

- 843f74d: Remove the custom symlink-preservation config from the TypeScript and webpack builds, and tighten exported typing for composite compilation.

  Improve built-in editor theme selection and active-line colors, add a tables playground demo, and refine table theming/rendering with explicit row, group, border, and pill styling tokens across the built-in Reactor themes.

## 5.3.0

### Minor Changes

- 90369e2: Export react-dom/client

## 5.2.1

### Patch Changes

- 7a189d0: Export missing batch store and also hotfix with tree nodes not collapsing or opening correctly if they are not ReactorTreeNodes

## 5.2.0

### Minor Changes

- aab22fb: Improve between-zone drag and drop UX and add a dedicated playground demo for it.
  - Added drag target highlighting for `useDroppableBetweenZone` using DnD theme hover colors.
  - Added shared gap configuration fields for between-zone hooks/widgets:
    - `gap_standard`
    - `gap_hint`
    - `gap_expand`
  - Added automatic hiding of the two drop zones around the currently dragged child.
  - Added support for rendering an end-of-list between-zone drop target.
  - Added `useDraggingElement` to centralize drag source element tracking.
  - Added a new `Drag + Drop` playground panel with vertical and horizontal demos and reorder reset.

## 5.1.0

### Minor Changes

- 8d89bbc: Polish tree rendering, command palette performance, color picker behavior, and editor suggest rendering integrations.
  - Tree rendering: move reactor node rendering through node-level `renderWidget(event, renderChild)` hooks, export tree child render types, and preserve custom wrappers (including entity DnD wrappers) when rendering and searching.
  - Command palette: reduce hover-driven rerenders by stabilizing category handlers and entry rendering (`PureComponent`/memoized entry wrappers), improving list interaction performance.
  - Color picker: refresh overlay styling to match theme inputs/buttons, add reset/close controls, improve layering behavior, and refine update flow for picker interactions.
  - Monaco/editor integration: add suggest renderer patch registration APIs, enable custom suggest icon/color transforms, and default inline suggest details on editor widgets while preserving consumer options.
  - Editor module setup: normalize editor layer manager initialization for module-editor activation.

- 19b76f8: Improve entity tree presenter grouping and panel/list UX behavior.
  - Add configurable tree grouping controls for entity presenters (`none`, `label2`, `tags`) and apply grouped tree rendering when selected.
  - Improve grouped tree readability by suppressing redundant secondary labels when grouping by secondary label.
  - Simplify panel category handling and align media panel categorization with core panels.
  - Improve secondary-label readability in built-in themes and align tree demo scrolling with Reactor scrollbar styling.

## 5.0.2

### Patch Changes

- 70533b4: Improve tree and descendant-loading behavior in Reactor widgets.
  - Refactor core tree node rendering into smaller widget/hook-focused modules for maintainability.
  - Add descendant loading error badges with actionable feedback handling.
  - Improve searchable entity/core tree behavior and related tree presenter integrations.
  - Align tree/demo-facing icon and state handling updates used by the current branch.

## 5.0.1

### Patch Changes

- 17f54d8: Refine tree rendering and search behavior, and expand demo coverage.
  - Update core tree/search internals in `reactor-mod` with the latest tree-system refactors and presenter integration adjustments.

## 5.0.0

### Major Changes

- 53bb55b: Expanded built-in theming and completed major editor/core migration off deprecated systems.
  - Added a new built-in core theme: `Bunny` (purple-forward), including registration, module wiring, and exports.
  - Refined core dark-theme polish for `Reactor` and `JourneyApps` to improve surface hierarchy, readability, card/table integration, and accent consistency.
  - Continued `Reactor Light` comfort pass with better separator clarity, softened contrast, and improved metadata/tag readability.
  - Tuned card metadata/tag chip styling to be more theme-aware and less visually harsh across light/dark themes.
  - Made card selection emphasis theme-specific across built-ins so selected states follow each theme accent language (for example Scarlet red, Journey orange, Bunny purple) instead of a shared blue treatment.
  - Improved selected tree-row background consistency across built-in themes, including Reactor-specific behavior where selection fill should remain subtle/neutral.
  - Refined panel/search icon contrast in light mode (including search-history affordances and tray glyph balance) for clearer visibility without reintroducing harsh saturation.
  - Polished status-card presentation in Reactor-family themes with better surface/background pairing and clearer border separation.
  - Improved table row striping behavior so even/odd row backgrounds are consistently rendered and easier to scan.
  - Reduced divider/separator intensity on key cards and settings surfaces so section boundaries read clearly without overpowering content.
  - Added safer theme-fragment resolution fallback logic to avoid hard runtime failures when a fragment lacks a requested theme key.
  - Added editor theme coupling for `Bunny` and guarded editor theme sync paths to avoid undefined selection/serialization regressions.
  - Updated action retrieval helpers in editor/demo/core touchpoints to use `ActionStore` directly.

  Breaking/migration notes:
  - Replaced editor theme provider workflow with entity-definition workflow (`EditorThemeEntityDefinition`) and migrated editor theme selection setting from `ProviderControl` to `EntitySetting`.
  - Removed legacy `EditorThemeProvider` usage and registration in editor module bootstrap.

- a96420d: Modernized core entity/action internals and removed deprecated provider + legacy DnD surfaces.
  - Added and expanded entity card presentation support, including richer describer-driven metadata rendering (`tags`, structured `labels`, and icon usage in cards).
  - Extended the describer API surface:
    - `EntityDescription.tags?: string[]` for lightweight chip-style classification.
    - `EntityDescription.labels?: EntityLabel[]` for structured key/value metadata rendering.
    - `EntityLabel` metadata now supports visual semantics (`color`, `colorForeground`, `tooltip`, `active`) and inline icon descriptors (`name`, `color`, `spin`).
  - Improved tree/card presenter UX parity with clearer empty states and search-result handling for entity collections.
  - Refined searchable tree result plumbing to report concrete matched entities, improving determinism and simplifying no-result checks.
  - Fixed searchable tree highlight lifecycle regressions (including nested tree/card contexts) to prevent initial match flicker/flash-out in active searches.
  - Stabilized tree collection rendering updates to avoid unnecessary node regeneration during search-driven rerenders.
  - Corrected deferred-force-update behavior used by tree widgets to prevent duplicate immediate+deferred update paths.
  - Refactored `EntityDefinition` to use explicit component banks per concern instead of a single mixed component collection.
  - Added reusable bank abstractions (`ComponentBank`, `PreferredSetBank`) and extracted concern-specific banks (`EntityEncoderBank`, `EntitySearchBank`).
  - Improved preferred describer preference behavior using `SetSetting`-backed controls and cleaner per-definition setting integration.
  - Reduced bank API indirection by standardizing on `getItems()`/`getPreferred()` usage.
  - Improved Reactor initialization ordering to reduce startup races across workspace, prefs, and UX store setup.
  - Fixed input-dialog initial value propagation so provided defaults are shown correctly.
  - Fixed `ArrayInput` initialization so initial values render immediately (without needing extra user interaction).
  - Improved dialog module imports to avoid root barrel coupling in dialog widget internals.
  - Fixed card presenter overflow/bleed issues so nested tree content is clipped correctly within card bounds.
  - Improved metadata/tag readability in card presenter output:
    - metadata icon colors now follow theme-aware foreground defaults more consistently.
    - tag chip styling was tuned to be less harsh while preserving contrast and readability.
  - Refined built-in theme card borders across Reactor/Scarlet/Oxide/Journey and improved Reactor Light hierarchy/contrast balance for clearer panel/tray/header boundaries.
  - Overhauled the Reactor Light theme palette to be easier on the eyes while improving structural clarity (surfaces, separators, metadata readability, and card/tag presentation).
  - Fixed a tree-search clear regression where stale text matches could persist until hover, by ensuring tree leaf/node widgets perform a post-listener-registration refresh.

  Breaking/migration notes:
  - Removed deprecated provider-based flows from core/editor paths and migrated key selections to entity definitions (`Workspace`, `EditorTheme`).
  - `System` is no longer the action access surface in active code paths; action lookup/registration now goes through `ActionStore`.
  - Migrated remaining legacy drag/drop integrations in active widget paths to `dnd3` hooks (`useDraggableEntity` / `useDraggableRaw`), and removed old `dnd`/`dnd2` usage from migrated surfaces.
  - Updated built-in and demo/editor module wiring to register and resolve actions through `ActionStore` instead of legacy `System` action helpers.

### Minor Changes

- 489e215: Implemented nested combobox behavior in `combo2`, improved keyboard/list ergonomics, and expanded demo coverage.

  ### Combo2 / nested comboboxes
  - Updated `ComboBoxStore2` and `ComboBox2Layer` flow to support rendering multiple active directives at once.
  - Added stable directive identity to `ComboBoxDirective` to improve multi-directive rendering behavior.
  - Extended simple directive behavior to open child directives from item `children` and support cascading nested menus.
  - Updated combobox item model usage to better support nested/right-content rendering paths.

  ### Combobox/list component cleanup
  - Refactored `ComboBoxItemWidget` with cleaner composition and right-side indicator handling for nested entries.
  - Converted `ComboBoxWidget` and `ControlledListWidget` to functional implementations and simplified selection/hover flow.
  - Added reusable `useKeyboardContext` hook and integrated it into list navigation.
  - Adjusted `RawComboBoxWidget` / `MultiDirectiveComboWidget` integration for updated hover payloads and keyboard flow.
  - Minor dimension observer update to support positioning updates used by nested menus.

  ### Entity-system menu shaping
  - Updated entity context-menu assembly in `EntityDefinition`:
    - deduplicates actions by action id before render,
    - supports grouped top-level action branches when multiple action groups exist,
    - keeps docs in nested resources structure.
  - Improved guide combo selection tracking for combo2 multi-directive behavior.

  ### Theme polish for combobox selection state
  - Updated Reactor and Hexagon combobox selected backgrounds to use theme-consistent accent styles.

  ### Demo updates
  - Expanded demo combobox panel with richer nested menu scenarios.
  - Added real entity-driven context-menu demo coverage.
  - Added demo todo actions (`RenameTodoAction`, `DuplicateTodoAction`) and grouped action metadata to exercise grouped nested menus.
  - Updated demo todo definition/model wiring to support richer nested and entity-menu behavior.

### Patch Changes

- 9fcd0a4: Re-export `EmptyReactorPanelModel` from the package index so consumers can construct it from `@journeyapps-labs/reactor-mod`.
- abd47fc: package bumps
- Updated dependencies [abd47fc]
  - @journeyapps-labs/lib-reactor-utils@2.0.9
  - @journeyapps-labs/lib-reactor-search@1.0.10

## 4.0.2

### Patch Changes

- 2bea4b2: - Fix issue with workspace deserialization race condition causing overconstraint check to fail
  - Remove lots of dead imports and dead code
  - Provide fallback font until primary font has loaded
- 2bea4b2: Bump all dependenciess
- Updated dependencies [2bea4b2]
  - @journeyapps-labs/lib-reactor-utils@2.0.8
  - @journeyapps-labs/lib-reactor-search@1.0.9

## 4.0.1

### Patch Changes

- e6ff8ce: Bump all dependencies
- Updated dependencies [e6ff8ce]
  - @journeyapps-labs/lib-reactor-utils@2.0.7
  - @journeyapps-labs/lib-reactor-search@1.0.8

## 4.0.0

### Major Changes

- 0b471b5: Deserialization in AbstractStore needs to be considered async in order to emit when deserilization occured.

## 3.0.3

### Patch Changes

- 7f06677: Update and ensure action validation in additionalButtons

## 3.0.2

### Patch Changes

- 9fe67f3: Small bug with positioning not being set with the SmartPositionWidget

## 3.0.1

### Patch Changes

- b691ff0: Fix issues with module-editor due to new monaco changes
- Updated dependencies [b691ff0]
  - @journeyapps-labs/lib-reactor-utils@2.0.6
  - @journeyapps-labs/lib-reactor-search@1.0.7

## 3.0.0

### Major Changes

- 2b3fd96: help buttons were removed, as they were mot used for the meta icons

### Patch Changes

- 2b3fd96: Bump all dependencies
- 2b3fd96: Fixed a positioning issue with the dimension observer
- Updated dependencies [2b3fd96]
  - @journeyapps-labs/lib-reactor-utils@2.0.5
  - @journeyapps-labs/lib-reactor-search@1.0.6

## 2.1.1

### Patch Changes

- 9f8ab19: Make sure that MultiSelectInput has values to enumerate over

## 2.1.0

### Minor Changes

- 6ab9986: - Added MultiSelectInput
  - Added MultiComboBoxDirective
  - Fixed TextAreaInput styling

### Patch Changes

- 1bd2ef3: Bump all dependencies
- Updated dependencies [1bd2ef3]
  - @journeyapps-labs/lib-reactor-search@1.0.5
  - @journeyapps-labs/lib-reactor-utils@2.0.4

## 2.0.0

### Major Changes

- 49b70e1: - Date inputs can now accept null
  - Improved nested panel serialization checks
  - Date controls now respect date display options configured in Reactor

### Patch Changes

- 5eb207d: All deps upgraded

## 1.2.3

### Patch Changes

- cb8db2f: - bump all dependencies
  - fix an issue where workspace constraint system may activate on an empty model causing an error
  - improve theme colors for table row buttons
  - update column display type to accept JSX.Element
- Updated dependencies [cb8db2f]
  - @journeyapps-labs/lib-reactor-utils@2.0.3
  - @journeyapps-labs/lib-reactor-search@1.0.4

## 1.2.2

### Patch Changes

- 4596785: - Improve themes, specifically input fields now have borders
  - Add support for SVG images as ImageMediaType
  - Consolidate the Switch component everywhere in Reactor
  - Improve the ImageInput and add the ability to clear images
- 4596785: Bump all dependencies
- Updated dependencies [4596785]
  - @journeyapps-labs/lib-reactor-utils@2.0.2
  - @journeyapps-labs/lib-reactor-search@1.0.3

## 1.2.1

### Patch Changes

- 26c9fad: Fix an issue where showDialog would hang if no handler was provided to the FormDialogDirective

## 1.2.0

### Minor Changes

- 0612bc5: Fix a positioning bug for SmartPositionWidget by introducing a new useDimensionObserver hook to track position every 10ms

### Patch Changes

- f4006d1: Bumped dependencies
- Updated dependencies [f4006d1]
  - @journeyapps-labs/lib-reactor-utils@2.0.1
  - @journeyapps-labs/lib-reactor-search@1.0.2

## 1.1.1

### Patch Changes

- e40a220: Add more libraries to the exported list

## 1.1.0

### Minor Changes

- d38098f: New createLogger function and also move to the new labs libraries

### Patch Changes

- Updated dependencies [d38098f]
- Updated dependencies [d38098f]
  - @journeyapps-labs/lib-reactor-search@1.0.1
  - @journeyapps-labs/lib-reactor-utils@2.0.0

## 1.0.1

### Patch Changes

- 46d4bf9: Fix an issue with the react version not matching the react-dom version
