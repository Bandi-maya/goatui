"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AttachmentFile {
  id: string | number;
  name: string;
  /** Display size, e.g. "2.4 MB". */
  size: string;
  kind?: "doc" | "img" | "audio";
  /** Upload progress 0-100; 100 means done. Default 100. */
  progress?: number;
}

const KIND_ICON: Record<string, React.ReactNode> = {
  doc: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /></svg>
  ),
  img: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
  ),
  audio: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>
  ),
};

export interface FileAttachmentCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title?: string;
  files?: readonly AttachmentFile[];
  defaultFiles?: readonly AttachmentFile[];
  onFilesChange?: (files: AttachmentFile[]) => void;
  /** Milliseconds between progress bumps for unfinished files; 0 disables. Default 0. */
  autoAdvance?: number;
  onDownload?: (file: AttachmentFile) => void;
  onAdd?: () => void;
  addLabel?: string;
  emptyText?: string;
}

/** An attachment list with upload progress bars, download and remove actions. */
const FileAttachmentCard = React.forwardRef<HTMLDivElement, FileAttachmentCardProps>(
  (
    {
      title = "Attachments",
      files,
      defaultFiles = [],
      onFilesChange,
      autoAdvance = 0,
      onDownload,
      onAdd,
      addLabel = "+ Add file",
      emptyText = "No attachments.",
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<AttachmentFile[]>([...defaultFiles]);
    const list = files ? [...files] : inner;
    const update = React.useCallback(
      (next: AttachmentFile[]) => {
        if (!files) setInner(next);
        onFilesChange?.(next);
      },
      [files, onFilesChange]
    );
    React.useEffect(() => {
      if (!autoAdvance) return;
      const t = setInterval(() => {
        update(list.map((f) => ((f.progress ?? 100) < 100 ? { ...f, progress: Math.min(100, (f.progress ?? 100) + 6) } : f)));
      }, autoAdvance);
      return () => clearInterval(t);
    });
    const uploading = list.some((f) => (f.progress ?? 100) < 100);
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-baseline justify-between">
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          <span className="text-xs text-muted-foreground">
            {list.length} files{uploading ? " · uploading" : ""}
          </span>
        </header>
        <ul className="mt-2 space-y-1">
          {list.map((f) => {
            const pct = f.progress ?? 100;
            const done = pct >= 100;
            return (
              <li key={f.id} className="flex items-center gap-2.5 rounded-lg p-1.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  {KIND_ICON[f.kind ?? "doc"]}
                </span>
                <div className="min-w-0 flex-1">
                  <strong className="block truncate text-xs font-semibold text-foreground">{f.name}</strong>
                  {done ? (
                    <span className="text-[11px] text-muted-foreground">{f.size}</span>
                  ) : (
                    <span className="mt-1 block h-1 w-full overflow-hidden rounded-full bg-muted">
                      <i className="block h-full rounded-full bg-primary transition-all" style={{ width: pct + "%" }} />
                    </span>
                  )}
                </div>
                {done ? (
                  <>
                    {onDownload && (
                      <button
                        type="button"
                        aria-label={"Download " + f.name}
                        onClick={() => onDownload(f)}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></svg>
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label={"Remove " + f.name}
                      onClick={() => update(list.filter((x) => x.id !== f.id))}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
                    </button>
                  </>
                ) : (
                  <span className="shrink-0 text-[10px] font-semibold tabular-nums text-muted-foreground">{pct}%</span>
                )}
              </li>
            );
          })}
          {!list.length && <li className="py-6 text-center text-xs text-muted-foreground">{emptyText}</li>}
        </ul>
        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            className="mt-2 flex h-11 w-full items-center justify-center rounded-md border border-border text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {addLabel}
          </button>
        )}
      </div>
    );
  }
);
FileAttachmentCard.displayName = "FileAttachmentCard";

export { FileAttachmentCard };
