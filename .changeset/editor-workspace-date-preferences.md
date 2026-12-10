---
'@journeyapps/reactor-mod': minor
'@journeyapps/reactor-mod-editor': minor
'@journeyapps/reactor-lib-utils': minor
---

**Date and time pickers**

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
