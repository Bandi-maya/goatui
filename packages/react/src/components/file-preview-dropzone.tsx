"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FilePreviewDropzoneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  files?: File[];
  defaultFiles?: File[];
  onFilesChange?: (files: File[]) => void;
  /** Same syntax as the input accept attribute. */
  accept?: string;
  multiple?: boolean;
  /** Largest file in bytes. Larger files are listed as rejected. */
  maxSize?: number;
  title?: string;
  hint?: string;
  /** Accessible name of the chosen files list. Default "Selected files". */
  listLabel?: string;
}

const fmtSize = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`);

function accepts(file: File, accept?: string): boolean {
  if (!accept) return true;
  const parts = accept.split(",").map((p) => p.trim().toLowerCase()).filter(Boolean);
  const name = file.name.toLowerCase();
  const type = (file.type || "").toLowerCase();
  return parts.some((p) => (p.startsWith(".") ? name.endsWith(p) : p.endsWith("/*") ? type.startsWith(p.slice(0, -1)) : type === p));
}

/** Drop zone that keeps the chosen files and previews them: a thumbnail for images, name and size for the rest, each with a Remove button. A real file input sits underneath for keyboard and screen readers. Object URLs are released on remove and unmount. */
export function FilePreviewDropzone({ files: filesProp, defaultFiles = [], onFilesChange, accept, multiple = true, maxSize, title = "Drop files here or browse", hint, listLabel = "Selected files", className, ...props }: FilePreviewDropzoneProps) {
  const [inner, setInner] = React.useState<File[]>(defaultFiles);
  const files = filesProp ?? inner;
  const [over, setOver] = React.useState(false);
  const [rejected, setRejected] = React.useState<string[]>([]);
  const input = React.useRef<HTMLInputElement>(null);
  const urls = React.useRef(new Map<File, string>());
  const [, force] = React.useState(0);

  const setFiles = (next: File[]) => { if (filesProp === undefined) setInner(next); onFilesChange?.(next); };
  const urlFor = (f: File) => {
    if (!f.type.startsWith("image/") || typeof URL === "undefined" || !URL.createObjectURL) return undefined;
    let u = urls.current.get(f);
    if (!u) { u = URL.createObjectURL(f); urls.current.set(f, u); }
    return u;
  };
  React.useEffect(() => {
    const map = urls.current;
    for (const [f, u] of map) if (!files.includes(f)) { URL.revokeObjectURL?.(u); map.delete(f); }
  });
  React.useEffect(() => () => { for (const u of urls.current.values()) URL.revokeObjectURL?.(u); urls.current.clear(); }, []);

  const take = (list: FileList | File[] | null) => {
    if (!list) return;
    const ok: File[] = []; const bad: string[] = [];
    for (const f of Array.from(list)) {
      if (!accepts(f, accept)) bad.push(`${f.name}: type not accepted`);
      else if (maxSize !== undefined && f.size > maxSize) bad.push(`${f.name}: larger than ${fmtSize(maxSize)}`);
      else ok.push(f);
    }
    setRejected(bad);
    if (ok.length) setFiles(multiple ? [...files, ...ok] : [ok[0]]);
    force((x) => x + 1);
  };

  return (
    <div className={cn("space-y-3", className)} {...props}>
      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer?.files ?? null); }}
        data-over={over || undefined}
        className={cn("relative flex min-h-32 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed p-6 text-center text-sm transition-colors motion-reduce:transition-none focus-within:outline-2 focus-within:outline-ring", over ? "border-primary bg-muted" : "border-border")}
      >
        <input ref={input} type="file" accept={accept} multiple={multiple} aria-label={title} className="absolute inset-0 size-full cursor-pointer opacity-0" onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
        <p className="font-medium">{title}</p>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      {rejected.length > 0 && (
        <ul role="alert" className="space-y-1 text-xs text-destructive">
          {rejected.map((r) => <li key={r}>{r}</li>)}
        </ul>
      )}
      {files.length > 0 && (
        <ul aria-label={listLabel} className="space-y-2">
          {files.map((f, i) => {
            const u = urlFor(f);
            return (
              <li key={`${f.name}-${f.size}-${i}`} className="flex items-center gap-3 rounded-lg border border-border bg-card p-2 text-sm">
                {u ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={u} alt="" className="size-12 shrink-0 rounded-md object-cover" />
                ) : (
                  <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold uppercase text-muted-foreground">{(f.name.split(".").pop() ?? "").slice(0, 4)}</span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{f.name}</span>
                  <span className="block text-xs text-muted-foreground">{fmtSize(f.size)}</span>
                </span>
                <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((x) => x !== f))} className="inline-flex size-11 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
                  <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 3l10 10M13 3L3 13" /></svg>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
