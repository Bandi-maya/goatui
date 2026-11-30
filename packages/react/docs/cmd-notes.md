# Command palette and quick actions: wiring notes

New files only. `src/cmd.ts` is a local barrel for tests; per the parent, append exports at the END of `src/index.ts` instead. Noindex: no gallery index entry beyond the docs pages below.

**Order dependency:** `cmd-parts.tsx` imports `useRovingKeys` from `components/creative-utils.ts` (Creative patch).

## 1. src/index.ts (append at END)
```ts
export * from "./cmd";
```
Names: CmdGroupHeading, CmdRecentRow, CmdArgInput, CmdEmptyResults, CmdActionPreview, CmdScopeChips, CmdResultRow, CmdKeyHintBar, CmdSkeletonRows, CmdBreadcrumb, CmdPinToggle, CmdUndoToast, cmdHighlight, cmdCountLabel, plus types (CmdTextPart, CmdPreviewDetail, CmdScope, CmdKeyHint, and the *Props types).
All names carry a Cmd prefix. Collision check was against my own tree only (Overlays, Search/filtering, Dev platform, Document tools, States and Pref were not visible beyond Document tools and Pref, which I wrote). No clashes with those two.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_M } from "./gallery-docs-m";` and before the marker `  ...GALLERY_DOCS_M,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_M } from "./gallery-demos-m";` and `  ...GALLERY_DEMOS_M,`

## 4. app/docs/package/component-families.ts
Add `"Command palette",` to FAMILY_ORDER (before "Other"). SLUG_FAMILY rows:
```ts
  // Command palette
  "cmd-group-heading": "Command palette", "cmd-recent-row": "Command palette", "cmd-arg-input": "Command palette", "cmd-empty-results": "Command palette", "cmd-action-preview": "Command palette", "cmd-scope-chips": "Command palette",
  "cmd-result-row": "Command palette", "cmd-key-hint-bar": "Command palette", "cmd-skeleton-rows": "Command palette", "cmd-breadcrumb": "Command palette", "cmd-pin-toggle": "Command palette", "cmd-undo-toast": "Command palette",
```

## 5. README.md
Add the line (and bump the count by 12):
`- **Command palette**: CmdActionPreview, CmdArgInput, CmdBreadcrumb, CmdEmptyResults, CmdGroupHeading, CmdKeyHintBar, CmdPinToggle, CmdRecentRow, CmdResultRow, CmdScopeChips, CmdSkeletonRows, CmdUndoToast`

## 6. Notes
- These are parts, not a palette. There is no search, ranking, focus management or open/close. The host owns the input, the listbox and arrow-key handling (CmdResultRow is a role option and takes `active`).
- CmdResultRow highlights with mark, bold and underline, so the match does not rely on colour.
- CmdUndoToast pauses its timer on hover and focus and restarts when `message` changes. It does not stack or position itself. Undo itself is the host's job.
- CmdBreadcrumb: Backspace goes up one level unless focus is in a text input.
- CmdScopeChips and CmdSkeletonRows are all parts in one file (`cmd-parts.tsx`), with helpers in `cmd-utils.ts`.
