# Notes and rich text editing: wiring notes

New files only. `src/notes.ts` is a local barrel for tests; append exports at the END of `src/index.ts` instead (parent's merge rule). Noindex: no gallery index entry beyond the docs pages. Docs letter is O (N was File).

No dependency on other families.

## 1. src/index.ts (append at END)
```ts
export * from "./notes";
```
Names: NoteCard, NoteCheckRow, NoteCallout, NoteLinkBlock, NoteMentionList, NoteDiffRow, NoteTagInput, NoteBacklinkRow, NoteFigure, NoteCodeBlock, NoteToggleBlock, NoteReminderChip, helpers noteDiff, noteDiffStats, noteFilterPeople, noteDueState, noteAddTag, noteLineCount, noteHost, plus types (NoteDiffKind, NoteDiffPart, NotePerson, NoteDueState, NoteTone, and the *Props types).
Collision check was against my own tree only.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_O } from "./gallery-docs-o";` and before the marker `  ...GALLERY_DOCS_O,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_O } from "./gallery-demos-o";` and `  ...GALLERY_DEMOS_O,`

## 4. app/docs/package/component-families.ts
Add `"Notes",` to FAMILY_ORDER (before "Other"). SLUG_FAMILY rows:
```ts
  "note-card": "Notes",
  "note-check-row": "Notes",
  "note-callout": "Notes",
  "note-link-block": "Notes",
  "note-mention-list": "Notes",
  "note-diff-row": "Notes",
  "note-tag-input": "Notes",
  "note-backlink-row": "Notes",
  "note-figure": "Notes",
  "note-code-block": "Notes",
  "note-toggle-block": "Notes",
  "note-reminder-chip": "Notes",
```

## 5. README.md
`- **Notes**: NoteBacklinkRow, NoteCallout, NoteCard, NoteCheckRow, NoteCodeBlock, NoteDiffRow, NoteFigure, NoteLinkBlock, NoteMentionList, NoteReminderChip, NoteTagInput, NoteToggleBlock` (+12 to the count)

## 6. Skipped as already covered (Doc tools, in tree)
Formatting toolbar (DocSelectionToolbar, has pressed states), slash menu (DocSlashMenu), find and replace bar (DocFindBar), comment gutter marker (DocCommentMarker), word count bar (DocWordCount), outline sidebar (DocOutline). Version list is DocVersionList, so only the diff row is new. Replaced with: NoteTagInput, NoteBacklinkRow, NoteFigure, NoteCodeBlock, NoteToggleBlock, NoteReminderChip. Docs reader, Editorial, Collab and Forms were not in my tree, so not checked.

## 7. Notes
- UI only: no editor, selection, drag, clipboard or link fetching. NoteCheckRow reorders by ArrowUp/Down on the handle; pointer drag is the host's. NoteCodeBlock copy goes through onCopy.
- NoteDiffRow marks changes with hidden text and underline/strike, not colour alone. Diff is by word (LCS), fine for notes, O(n*m) for very long text.
- NoteMentionList is a standalone listbox with its own keys when focused. A text editor that keeps focus needs to forward keys.
- Callout and reminder colours use success, warning and destructive tokens.
