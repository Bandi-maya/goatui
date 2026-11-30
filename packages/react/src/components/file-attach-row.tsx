"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FxClip, FxX } from "./forms-extras-shared";

export interface FileAttachRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  onChange?: (files: File[]) => void;
}

const fmt = (bytes: number) =>
  bytes < 1024 ? `${bytes} B` : bytes < 1048576 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / 1048576).toFixed(1)} MB`;

const FileAttachRow = React.forwardRef<HTMLDivElement, FileAttachRowProps>(
  ({ className, label = "Attachments", accept, multiple = true, maxFiles = 5, onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [files, setFiles] = React.useState<File[]>([]);

    const update = (next: File[]) => {
      setFiles(next);
      onChange?.(next);
    };
    const add = (list: FileList | null) => {
      if (!list) return;
      const next = multiple ? [...files, ...Array.from(list)] : Array.from(list).slice(0, 1);
      update(next.slice(0, maxFiles));
      if (inputRef.current) inputRef.current.value = "";
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold tracking-tight text-foreground">{label}</span>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={files.length >= maxFiles}
            className="flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-muted disabled:opacity-40"
          >
            <FxClip size={13} />
            Attach file
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => add(e.target.files)}
          className="sr-only"
          aria-label="Choose files to attach"
        />
        {files.length === 0 ? (
          <p className="mt-2 text-xs text-muted-foreground">Nothing attached yet. Up to {maxFiles} files.</p>
        ) : (
          <ul className="mt-2 space-y-1.5" aria-label="Attached files">
            <AnimatePresence initial={false}>
              {files.map((f, i) => (
                <motion.li
                  key={`${f.name}-${i}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: reduceMotion ? 0 : 0.15 }}
                  className="flex min-h-11 items-center gap-2.5 rounded-md border border-border bg-muted/30 px-2.5"
                >
                  <FxClip size={13} className="shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1 truncate text-xs font-medium text-foreground">{f.name}</span>
                  <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{fmt(f.size)}</span>
                  <button
                    type="button"
                    onClick={() => update(files.filter((_, j) => j !== i))}
                    aria-label={`Remove ${f.name}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <FxX size={12} />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    );
  }
);
FileAttachRow.displayName = "FileAttachRow";

export { FileAttachRow };
