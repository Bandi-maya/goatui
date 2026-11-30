# Merge notes: Menus, Modals, Tabs, Overlays (36 components)

All component code is in new files. Shared-file edits, already applied in this patch:

1. `packages/react/src/index.ts`: block appended at the END, starting with `// Gallery families: Menus, Modals, Tabs` (about 45 export lines, no existing line changed).
2. `app/docs/package/components-data.ts`: 36 entries inserted just before the closing `];` of `COMPONENT_DOCS`, starting at slug `underline-tabs`.
3. `app/docs/package/component-demo.tsx`: one import line (`import { GALLERY_DEMOS } from "./demos-gallery-menus-modals-tabs";`) and `...GALLERY_DEMOS,` as the first entry in `DEMOS`.

New files: `src/lib/{tab-core,menu-core,modal-core}.tsx`, 36 components in `src/components/`, `tests/gallery-{tabs,menus,modals,more}.test.tsx`, `app/docs/package/demos-gallery-menus-modals-tabs.tsx`.

Name collisions with worker C: my sheet is `SlideSheet` (file slide-sheet.tsx, slug slide-sheet) and my command palette is `CommandDialog` (command-dialog.tsx, slug command-dialog), so they do not clash with worker C's `Sheet` and `CommandPalette`. The integrator can drop either pair if they want one implementation.
If another worker also edits these three shared spots, keep both sets of lines. No dependency changes in package.json.

## Group 3 additions
KanbanBoard, Tilt3D, EqualizerTabs, Drawer, NotificationList (exports appended to index.ts, docs entries before the closing `];`, demos in demos-gallery-menus-modals-tabs.tsx).
Axe test: tests/a11y-gallery.test.tsx runs axe-core over every demo.
