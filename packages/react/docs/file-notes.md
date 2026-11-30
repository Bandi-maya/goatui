# Data import and file handling: wiring notes

New files only. `src/files.ts` is a local barrel for tests; append exports at the END of `src/index.ts` instead (parent's merge rule, recorded in the assignment). Noindex: no gallery index entry beyond the docs pages.

No dependency on other families. `fileFormatSize` and `fileInitials` duplicate Pref/Doc helpers on purpose.

## 1. src/index.ts (append at END)
```ts
export * from "./files";
```
Names: FileCsvMapRow, FileImportPreview, FileUploadRow, FileTypeChip, FileConflictBody, FileExportJobRow, FileQuotaMeter, FileVersionRow, FileRenamePreview, FileCrumbDrop, FileSharedRow, FileTrashRow, helpers fileFormatSize, fileExtension, fileDaysLeft, fileRenamePreview, fileSuggestField, fileInitials, plus types (FileMapField, FileCellError, FileUploadStatus, FileConflictChoice, FileVersionInfo, FileJobStatus, FileQuotaFolder, FileRenameResult, FileCrumb, FileSharePerson, and the *Props types).
Collision check was against my own tree only.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_N } from "./gallery-docs-n";` and before the marker `  ...GALLERY_DOCS_N,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_N } from "./gallery-demos-n";` and `  ...GALLERY_DEMOS_N,`

## 4. app/docs/package/component-families.ts
Add `"Files",` to FAMILY_ORDER (before "Other"). SLUG_FAMILY rows:
```ts
  "file-csv-map-row": "Files",
  "file-import-preview": "Files",
  "file-upload-row": "Files",
  "file-type-chip": "Files",
  "file-conflict-body": "Files",
  "file-export-job-row": "Files",
  "file-quota-meter": "Files",
  "file-version-row": "Files",
  "file-rename-preview": "Files",
  "file-crumb-drop": "Files",
  "file-shared-row": "Files",
  "file-trash-row": "Files",
```

## 5. README.md
`- **Files**: FileConflictBody, FileCrumbDrop, FileCsvMapRow, FileExportJobRow, FileImportPreview, FileQuotaMeter, FileRenamePreview, FileSharedRow, FileTrashRow, FileTypeChip, FileUploadRow, FileVersionRow` (+12 to the count)

## 6. Notes
- UI only: no CSV parsing, upload, transfer, export, rename or delete. The host does the work and passes state in.
- FileCrumbDrop is drop-only. The host must give keyboard users another way to move (a Move to option).
- Error cells in FileImportPreview use a mark and screen reader text, not colour alone.
- FileTrashRow takes a `now` prop so tests and demos are deterministic.
