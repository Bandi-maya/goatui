import * as React from "react";
import { cn } from "../lib/utils";
import { fileDaysLeft, fileExtension, fileFormatSize, fileInitials, fileRenamePreview } from "./file-utils";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const btn = cn("min-h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50", ring);
const primary = cn("min-h-8 cursor-pointer rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50", ring);
type Div = React.HTMLAttributes<HTMLDivElement>;

/* 1. CSV column mapping row */
export interface FileMapField { id: string; label: string }
export interface FileCsvMapRowProps extends Omit<Div, "onChange"> { header: string; sample?: string; fields: readonly FileMapField[]; value: string; onChange: (fieldId: string) => void; skipLabel?: string }
const FileCsvMapRow = React.forwardRef<HTMLDivElement, FileCsvMapRowProps>(({ header, sample, fields, value, onChange, skipLabel = "Skip this column", className, ...props }, ref) => {
  const uid = React.useId();
  return (
    <div ref={ref} className={cn("grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-2", className)} {...props}>
      <div className="min-w-0"><p className="truncate text-sm font-medium">{header}</p>{sample && <p className="truncate text-xs text-muted-foreground">e.g. {sample}</p>}</div>
      <span aria-hidden className="text-muted-foreground">→</span>
      <select id={uid} aria-label={`Map ${header} to`} value={value} onChange={(e) => onChange(e.target.value)} className={cn("min-h-9 w-full rounded-md border border-input bg-background px-2 text-sm", ring)}>
        <option value="">{skipLabel}</option>
        {fields.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
      </select>
    </div>
  );
});
FileCsvMapRow.displayName = "FileCsvMapRow";

/* 2. Import preview table */
export interface FileCellError { row: number; col: number; message: string }
export interface FileImportPreviewProps extends Omit<React.HTMLAttributes<HTMLTableElement>, "children"> { columns: readonly string[]; rows: readonly (readonly string[])[]; errors?: readonly FileCellError[]; caption?: string }
const FileImportPreview = React.forwardRef<HTMLTableElement, FileImportPreviewProps>(({ columns, rows, errors = [], caption = "Import preview", className, ...props }, ref) => {
  const bad = new Map(errors.map((e) => [`${e.row}:${e.col}`, e.message]));
  return (
    <div className="grid gap-2">
      <p role="status" className={cn("text-xs", errors.length ? "text-destructive" : "text-muted-foreground")}>{errors.length ? `${errors.length} ${errors.length === 1 ? "cell needs" : "cells need"} fixing.` : "No problems found."}</p>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table ref={ref} className={cn("w-full text-left text-sm", className)} {...props}>
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-muted text-xs"><tr><th scope="col" className="px-3 py-2 font-medium">#</th>{columns.map((c) => <th key={c} scope="col" className="px-3 py-2 font-medium">{c}</th>)}</tr></thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-t border-border">
                <th scope="row" className="px-3 py-2 text-xs font-normal text-muted-foreground">{ri + 1}</th>
                {columns.map((_, ci) => {
                  const msg = bad.get(`${ri}:${ci}`);
                  return <td key={ci} aria-invalid={msg ? true : undefined} className={cn("px-3 py-2", msg && "bg-destructive/10 text-destructive")}>
                    {r[ci] ?? ""}{msg && <><span aria-hidden> !</span><span className="sr-only"> Error: {msg}</span></>}
                  </td>;
                })}
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={columns.length + 1} className="px-3 py-6 text-center text-muted-foreground">No rows.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
});
FileImportPreview.displayName = "FileImportPreview";

/* 3. Upload progress row */
export type FileUploadStatus = "uploading" | "done" | "failed" | "canceled";
export interface FileUploadRowProps extends Div { name: string; size?: number; progress?: number; status?: FileUploadStatus; onCancel?: () => void; onRetry?: () => void; error?: string }
const FileUploadRow = React.forwardRef<HTMLDivElement, FileUploadRowProps>(({ name, size, progress = 0, status = "uploading", onCancel, onRetry, error, className, ...props }, ref) => {
  const pct = Math.min(100, Math.max(0, Math.round(progress)));
  const text = status === "uploading" ? `${pct}%` : status === "done" ? "Uploaded" : status === "canceled" ? "Canceled" : error ?? "Failed";
  return (
    <div ref={ref} className={cn("grid gap-1 py-2", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 truncate text-sm font-medium">{name}{size !== undefined && <span className="ml-2 text-xs font-normal text-muted-foreground">{fileFormatSize(size)}</span>}</p>
        <span role={status === "failed" ? "alert" : "status"} className={cn("text-xs tabular-nums", status === "failed" ? "text-destructive" : "text-muted-foreground")}>{text}</span>
        {status === "uploading" && onCancel && <button type="button" aria-label={`Cancel upload of ${name}`} onClick={onCancel} className={btn}>Cancel</button>}
        {(status === "failed" || status === "canceled") && onRetry && <button type="button" aria-label={`Retry upload of ${name}`} onClick={onRetry} className={btn}>Retry</button>}
      </div>
      {status === "uploading" && <div role="progressbar" aria-label={`Uploading ${name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-1.5 overflow-hidden rounded-full bg-muted"><div style={{ width: `${pct}%` }} className="h-full rounded-full bg-primary" /></div>}
    </div>
  );
});
FileUploadRow.displayName = "FileUploadRow";

/* 4. File type chip */
export interface FileTypeChipProps extends React.HTMLAttributes<HTMLSpanElement> { name: string; size?: number }
const FileTypeChip = React.forwardRef<HTMLSpanElement, FileTypeChipProps>(({ name, size, className, ...props }, ref) => {
  const ext = fileExtension(name);
  return (
    <span ref={ref} className={cn("inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-card-foreground", className)} {...props}>
      <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase">{ext || "file"}</span>
      <span className="max-w-40 truncate">{name}</span>
      {size !== undefined && <span className="tabular-nums text-muted-foreground">{fileFormatSize(size)}</span>}
    </span>
  );
});
FileTypeChip.displayName = "FileTypeChip";

/* 5. Duplicate conflict body */
export type FileConflictChoice = "replace" | "keep-both" | "skip";
export interface FileVersionInfo { size: number; modified: string }
export interface FileConflictBodyProps extends Omit<Div, "onSelect"> { name: string; existing: FileVersionInfo; incoming: FileVersionInfo; onChoose: (choice: FileConflictChoice, applyToAll: boolean) => void; showApplyAll?: boolean }
const FileConflictBody = React.forwardRef<HTMLDivElement, FileConflictBodyProps>(({ name, existing, incoming, onChoose, showApplyAll = false, className, ...props }, ref) => {
  const [all, setAll] = React.useState(false);
  const col = (t: string, v: FileVersionInfo) => <div className="grid gap-0.5 rounded-lg border border-border p-3 text-xs"><p className="font-semibold">{t}</p><p>{fileFormatSize(v.size)}</p><p className="text-muted-foreground">{v.modified}</p></div>;
  return (
    <div ref={ref} className={cn("grid gap-3", className)} {...props}>
      <p className="text-sm"><strong className="font-semibold">{name}</strong> already exists in this folder.</p>
      <div className="grid grid-cols-2 gap-3">{col("Existing", existing)}{col("Incoming", incoming)}</div>
      {showApplyAll && <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />Do this for all conflicts</label>}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onChoose("replace", all)} className={primary}>Replace</button>
        <button type="button" onClick={() => onChoose("keep-both", all)} className={btn}>Keep both</button>
        <button type="button" onClick={() => onChoose("skip", all)} className={btn}>Skip</button>
      </div>
    </div>
  );
});
FileConflictBody.displayName = "FileConflictBody";

/* 6. Export job row */
export type FileJobStatus = "queued" | "running" | "ready" | "failed";
export interface FileExportJobRowProps extends Div { name: string; status: FileJobStatus; progress?: number; downloadHref?: string; onRetry?: () => void; note?: string }
const FileExportJobRow = React.forwardRef<HTMLDivElement, FileExportJobRowProps>(({ name, status, progress, downloadHref, onRetry, note, className, ...props }, ref) => {
  const pct = progress === undefined ? undefined : Math.min(100, Math.max(0, Math.round(progress)));
  const text = status === "queued" ? "Waiting to start" : status === "running" ? (pct === undefined ? "Preparing..." : `Preparing ${pct}%`) : status === "ready" ? "Ready" : "Failed";
  return (
    <div ref={ref} className={cn("grid gap-1 py-2", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 truncate text-sm font-medium">{name}</p>
        <span role={status === "failed" ? "alert" : "status"} className={cn("text-xs", status === "failed" ? "text-destructive" : "text-muted-foreground")}>{text}</span>
        {status === "ready" && downloadHref && <a href={downloadHref} aria-label={`Download ${name}`} className={cn("inline-flex min-h-8 items-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground", ring)}>Download</a>}
        {status === "failed" && onRetry && <button type="button" aria-label={`Retry ${name}`} onClick={onRetry} className={btn}>Retry</button>}
      </div>
      {status === "running" && pct !== undefined && <div role="progressbar" aria-label={`Preparing ${name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-1.5 overflow-hidden rounded-full bg-muted"><div style={{ width: `${pct}%` }} className="h-full rounded-full bg-primary" /></div>}
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
FileExportJobRow.displayName = "FileExportJobRow";

/* 7. Quota meter per folder */
export interface FileQuotaFolder { id: string; name: string; bytes: number }
export interface FileQuotaMeterProps extends Div { folders: readonly FileQuotaFolder[]; total: number; label?: string }
const FileQuotaMeter = React.forwardRef<HTMLDivElement, FileQuotaMeterProps>(({ folders, total, label = "Storage by folder", className, ...props }, ref) => {
  const used = folders.reduce((s, f) => s + Math.max(0, f.bytes), 0);
  const pct = (n: number) => (total > 0 ? Math.min(100, (n / total) * 100) : 0);
  const sorted = [...folders].sort((a, b) => b.bytes - a.bytes);
  return (
    <div ref={ref} className={cn("grid gap-2", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-medium">{label}</p><p className="text-xs tabular-nums text-muted-foreground">{fileFormatSize(used)} of {fileFormatSize(total)}</p></div>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct(used))} aria-valuetext={`${Math.round(pct(used))}% used`} className="flex h-2 overflow-hidden rounded-full bg-muted">
        {sorted.map((f, i) => <div key={f.id} style={{ width: `${pct(f.bytes)}%`, opacity: Math.max(0.35, 1 - i * 0.18) }} className="h-full border-r border-background bg-primary" />)}
      </div>
      <ul className="grid gap-1 text-xs">
        {sorted.map((f) => <li key={f.id} className="flex justify-between gap-3"><span className="truncate">{f.name}</span><span className="tabular-nums text-muted-foreground">{fileFormatSize(f.bytes)}</span></li>)}
        {folders.length === 0 && <li className="text-muted-foreground">No folders.</li>}
      </ul>
    </div>
  );
});
FileQuotaMeter.displayName = "FileQuotaMeter";

/* 8. File version row */
export interface FileVersionRowProps extends Div { label: string; time: string; author?: string; size?: number; current?: boolean; onRestore?: () => void; onDownload?: () => void }
const FileVersionRow = React.forwardRef<HTMLDivElement, FileVersionRowProps>(({ label, time, author, size, current = false, onRestore, onDownload, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center gap-3 py-2", className)} {...props}>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-medium">{label}{current && <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">Current</span>}</p>
      <p className="text-xs text-muted-foreground">{[time, author, size !== undefined ? fileFormatSize(size) : null].filter(Boolean).join(" · ")}</p>
    </div>
    {onDownload && <button type="button" aria-label={`Download ${label}`} onClick={onDownload} className={btn}>Download</button>}
    {onRestore && !current && <button type="button" aria-label={`Restore ${label}`} onClick={onRestore} className={btn}>Restore</button>}
  </div>
));
FileVersionRow.displayName = "FileVersionRow";

/* 9. Bulk rename preview */
export interface FileRenamePreviewProps extends Omit<Div, "onChange"> { names: readonly string[]; pattern: string; onPatternChange: (pattern: string) => void; onApply?: (renames: { from: string; to: string }[]) => void; start?: number; pad?: number }
const FileRenamePreview = React.forwardRef<HTMLDivElement, FileRenamePreviewProps>(({ names, pattern, onPatternChange, onApply, start, pad, className, ...props }, ref) => {
  const uid = React.useId();
  const res = fileRenamePreview(names, pattern, { start, pad });
  const conflicts = res.filter((r) => r.conflict).length;
  const changed = res.filter((r) => r.to !== r.from);
  return (
    <div ref={ref} className={cn("grid gap-3", className)} {...props}>
      <div className="grid gap-1">
        <label htmlFor={uid} className="text-sm font-medium">Rename pattern</label>
        <input id={uid} value={pattern} onChange={(e) => onPatternChange(e.target.value)} aria-describedby={`${uid}-h`} className={cn("min-h-9 rounded-md border border-input bg-background px-2 font-mono text-sm", ring)} />
        <p id={`${uid}-h`} className="text-xs text-muted-foreground">Use {"{name}"}, {"{ext}"} and {"{n}"}.</p>
      </div>
      <ul aria-label="Rename preview" className="grid gap-1 text-sm">
        {res.map((r, i) => <li key={i} className="flex flex-wrap items-center gap-2"><span className="text-muted-foreground line-through decoration-1">{r.from}</span><span aria-hidden>→</span><span className={cn("font-medium", r.conflict && "text-destructive")}>{r.to || "(empty)"}</span>{r.conflict && <span className="text-xs text-destructive">Conflict</span>}</li>)}
        {res.length === 0 && <li className="text-muted-foreground">No files selected.</li>}
      </ul>
      <p role="status" className="text-xs text-muted-foreground">{conflicts ? `${conflicts} ${conflicts === 1 ? "name conflicts" : "names conflict"}.` : `${changed.length} of ${res.length} will change.`}</p>
      {onApply && <div><button type="button" disabled={conflicts > 0 || changed.length === 0} onClick={() => onApply(changed.map(({ from, to }) => ({ from, to })))} className={primary}>Rename {changed.length} {changed.length === 1 ? "file" : "files"}</button></div>}
    </div>
  );
});
FileRenamePreview.displayName = "FileRenamePreview";

/* 10. Folder breadcrumb with drop target */
export interface FileCrumb { id: string; name: string }
export interface FileCrumbDropProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect" | "onDrop"> { path: readonly FileCrumb[]; onNavigate: (id: string) => void; onDropTo?: (id: string, data: DataTransfer | null) => void }
const FileCrumbDrop = React.forwardRef<HTMLElement, FileCrumbDropProps>(({ path, onNavigate, onDropTo, className, ...props }, ref) => {
  const [over, setOver] = React.useState<string | null>(null);
  return (
    <nav ref={ref} aria-label="Folder path" className={cn("text-sm", className)} {...props}>
      <ol className="flex flex-wrap items-center gap-1">
        {path.map((c, i) => {
          const last = i === path.length - 1;
          const drop = onDropTo && !last ? { onDragOver: (e: React.DragEvent) => { e.preventDefault(); setOver(c.id); }, onDragLeave: () => setOver((o) => (o === c.id ? null : o)), onDrop: (e: React.DragEvent) => { e.preventDefault(); setOver(null); onDropTo(c.id, e.dataTransfer ?? null); } } : {};
          return <li key={c.id} className="flex items-center gap-1">
            {last ? <span aria-current="page" className="px-1 font-semibold">{c.name}</span>
              : <button type="button" data-drop-over={over === c.id ? "" : undefined} onClick={() => onNavigate(c.id)} {...drop} className={cn("cursor-pointer rounded px-1 py-0.5 text-muted-foreground hover:bg-muted hover:text-foreground", ring, over === c.id && "bg-primary/10 text-primary ring-2 ring-primary")}>{c.name}</button>}
            {!last && <span aria-hidden className="text-muted-foreground">/</span>}
          </li>;
        })}
      </ol>
    </nav>
  );
});
FileCrumbDrop.displayName = "FileCrumbDrop";

/* 11. Shared with row */
export interface FileSharePerson { id: string; name: string; role?: string }
export interface FileSharedRowProps extends Div { people: readonly FileSharePerson[]; max?: number; onManage?: () => void }
const FileSharedRow = React.forwardRef<HTMLDivElement, FileSharedRowProps>(({ people, max = 3, onManage, className, ...props }, ref) => {
  const shown = people.slice(0, Math.max(1, max));
  const rest = people.length - shown.length;
  return (
    <div ref={ref} className={cn("flex items-center gap-3", className)} {...props}>
      {people.length === 0 ? <p className="text-sm text-muted-foreground">Only you</p> : (<>
        <div className="flex -space-x-2" aria-hidden>{shown.map((p) => <span key={p.id} className="grid size-7 place-items-center rounded-full border-2 border-background bg-muted text-[11px] font-semibold">{fileInitials(p.name)}</span>)}{rest > 0 && <span className="grid size-7 place-items-center rounded-full border-2 border-background bg-muted text-[11px]">+{rest}</span>}</div>
        <p className="min-w-0 flex-1 truncate text-sm">Shared with {shown.map((p) => p.name).join(", ")}{rest > 0 ? ` and ${rest} ${rest === 1 ? "other" : "others"}` : ""}</p>
      </>)}
      {onManage && <button type="button" onClick={onManage} className={btn}>Manage</button>}
    </div>
  );
});
FileSharedRow.displayName = "FileSharedRow";

/* 12. Trash item row */
export interface FileTrashRowProps extends Div { name: string; size?: number; deletedAt: Date; retentionDays?: number; now?: Date; onRestore?: () => void; onDeleteForever?: () => void }
const FileTrashRow = React.forwardRef<HTMLDivElement, FileTrashRowProps>(({ name, size, deletedAt, retentionDays = 30, now, onRestore, onDeleteForever, className, ...props }, ref) => {
  const [confirm, setConfirm] = React.useState(false);
  const left = fileDaysLeft(deletedAt, retentionDays, now);
  const text = left === 0 ? "Deletes today" : `${left} ${left === 1 ? "day" : "days"} left`;
  return (
    <div ref={ref} className={cn("flex items-center gap-3 py-2", className)} onKeyDown={(e) => { if (e.key === "Escape") setConfirm(false); }} {...props}>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{name}</p><p className={cn("text-xs", left <= 3 ? "text-destructive" : "text-muted-foreground")}>{[text, size !== undefined ? fileFormatSize(size) : null].filter(Boolean).join(" · ")}</p></div>
      {onRestore && <button type="button" aria-label={`Restore ${name}`} onClick={onRestore} className={btn}>Restore</button>}
      {onDeleteForever && (confirm
        ? <div role="group" aria-label={`Delete ${name} forever?`} className="flex gap-1"><button type="button" autoFocus onClick={() => { setConfirm(false); onDeleteForever(); }} className={cn(btn, "border-destructive text-destructive")}>Delete forever</button><button type="button" onClick={() => setConfirm(false)} className={btn}>Cancel</button></div>
        : <button type="button" aria-label={`Delete ${name} forever`} onClick={() => setConfirm(true)} className={btn}>Delete</button>)}
    </div>
  );
});
FileTrashRow.displayName = "FileTrashRow";

export { FileCsvMapRow, FileImportPreview, FileUploadRow, FileTypeChip, FileConflictBody, FileExportJobRow, FileQuotaMeter, FileVersionRow, FileRenamePreview, FileCrumbDrop, FileSharedRow, FileTrashRow };
