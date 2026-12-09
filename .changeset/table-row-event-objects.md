---
'@journeyapps/reactor-mod': major
---

Table row callbacks now receive a single event object. Migrate existing table context menus from `onContextMenu={(position, row) => ...}` to `onContextMenu={({ position, row }) => ...}`.

Use `onRowDoubleClick={({ row, cell, position }) => ...}` to handle a double-click. Both callbacks provide viewport coordinates in `position` and the originating cell's column and raw value in `cell`.
