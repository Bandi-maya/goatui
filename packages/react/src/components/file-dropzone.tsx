"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FileDropzoneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onDrop" | "title"> {
  /** Receives accepted files from a drop or the picker. */
  onFiles?: (files: File[]) => void;
  /** Called with files that were rejected and the reason. */
  onReject?: (files: File[], reason: "type" | "size" | "count") => void;
  /** Accepted types, as in the native accept attribute. */
  accept?: string;
  multiple?: boolean;
  /** Maximum size per file in bytes. */
  maxSize?: number;
  disabled?: boolean;
  title?: React.ReactNode;
  hint?: React.ReactNode;
}

const matches = (f: File, accept?: string) => {
  if (!accept) return true;
  return accept.split(",").map((s) => s.trim().toLowerCase()).some((a) =>
    a.startsWith(".") ? f.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? f.type.startsWith(a.slice(0, -1)) : f.type === a
  );
};

/** Drag files in or click to browse. Keyboard users get the same picker with Enter or Space. */
const FileDropzone = React.forwardRef<HTMLDivElement, FileDropzoneProps>(
  ({ onFiles, onReject, accept, multiple = false, maxSize, disabled, title = "Drop files here or browse", hint, className, ...props }, ref) => {
    const input = React.useRef<HTMLInputElement>(null);
    const [over, setOver] = React.useState(false);
    const handle = (list: FileList | File[] | null) => {
      let files = Array.from(list ?? []);
      if (!files.length) return;
      if (!multiple && files.length > 1) {
        onReject?.(files.slice(1), "count");
        files = files.slice(0, 1);
      }
      const badType = files.filter((f) => !matches(f, accept));
      if (badType.length) onReject?.(badType, "type");
      const rest = files.filter((f) => matches(f, accept));
      const tooBig = maxSize !== undefined ? rest.filter((f) => f.size > maxSize) : [];
      if (tooBig.length) onReject?.(tooBig, "size");
      const ok = rest.filter((f) => !tooBig.includes(f));
      if (ok.length) onFiles?.(ok);
    };
    return (
      <div
        ref={ref}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        data-over={over || undefined}
        onClick={() => !disabled && input.current?.click()}
        onKeyDown={(e) => {
          if (disabled || (e.key !== "Enter" && e.key !== " ")) return;
          e.preventDefault();
          input.current?.click();
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (!disabled) handle(e.dataTransfer.files);
        }}
        className={cn(
          "flex min-h-32 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed p-6 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
          over ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted/50",
          className
        )}
        {...props}
      >
        <input ref={input} type="file" hidden accept={accept} multiple={multiple} data-testid="dropzone-input" onChange={(e) => { handle(e.target.files); e.target.value = ""; }} />
        <span className="text-sm font-medium text-foreground">{title}</span>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
    );
  }
);
FileDropzone.displayName = "FileDropzone";
export { FileDropzone };
