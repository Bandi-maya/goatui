"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FileEntry {
  id: string;
  name: string;
  /** Size in bytes. */
  size: number;
  /** Extension shown on the tile, for example "pdf". */
  ext?: string;
  modified?: string;
  /** 0 to 100 while uploading. Omit when done. */
  progress?: number;
}

export interface FileListProps extends React.HTMLAttributes<HTMLUListElement> {
  files: readonly FileEntry[];
  onRemove?: (id: string) => void;
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  const u = ["KB", "MB", "GB"]; let v = n / 1024, i = 0;
  while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
  return `${v < 10 ? v.toFixed(1) : Math.round(v)} ${u[i]}`;
}

/** Files with an extension tile, human size, upload progress and a remove button. */
const FileList = React.forwardRef<HTMLUListElement, FileListProps>(({ files, onRemove, className, ...props }, ref) => (
  <ul ref={ref} className={cn("flex flex-col gap-2", className)} {...props}>
    {files.map((f) => {
      const ext = (f.ext ?? f.name.split(".").pop() ?? "").slice(0, 4).toUpperCase();
      const up = f.progress != null && f.progress < 100;
      return (
        <li key={f.id} className="flex min-h-14 items-center gap-3 rounded-md border border-border bg-card px-3 py-2">
          <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-[11px] font-semibold text-foreground">{ext}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground">{f.name}</span>
            <span className="block text-xs tabular-nums text-muted-foreground">{formatBytes(f.size)}{f.modified ? ` · ${f.modified}` : ""}{up ? ` · ${f.progress}%` : ""}</span>
            {up && <span role="progressbar" aria-label={`Uploading ${f.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={f.progress} className="mt-1 block h-1 overflow-hidden rounded-full bg-border"><span className="block h-full rounded-full bg-primary transition-[width] duration-200" style={{ width: `${f.progress}%` }} /></span>}
          </span>
          {onRemove && <button type="button" aria-label={`Remove ${f.name}`} onClick={() => onRemove(f.id)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M5 5l10 10M15 5L5 15" /></svg></button>}
        </li>
      );
    })}
  </ul>
));
FileList.displayName = "FileList";

export { FileList };
