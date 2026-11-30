"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Spinner } from "../lib/bff-shared";

export interface UploadButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "onChange"> {
  /** Receives the chosen files. */
  onFiles?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  /** Shows a spinner and blocks new picks while true. */
  uploading?: boolean;
  /** 0 to 1. Fills the button while uploading. */
  progress?: number;
}

/** Opens the file picker. While uploading it fills with progress. */
const UploadButton = React.forwardRef<HTMLButtonElement, UploadButtonProps>(
  ({ onFiles, accept, multiple, uploading = false, progress, className, children = "Upload file", ...props }, ref) => {
    const input = React.useRef<HTMLInputElement>(null);
    const pct = Math.round(Math.min(1, Math.max(0, progress ?? 0)) * 100);
    return (
      <>
        <input
          ref={input}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          data-testid="upload-input"
          onChange={(e) => {
            const f = Array.from(e.target.files ?? []);
            if (f.length) onFiles?.(f);
            e.target.value = "";
          }}
        />
        <button
          ref={ref}
          type="button"
          aria-busy={uploading || undefined}
          disabled={uploading || props.disabled}
          onClick={() => input.current?.click()}
          className={cn(
            "relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-xl border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70",
            className
          )}
          {...props}
        >
          {uploading && progress !== undefined && <span aria-hidden className="absolute inset-y-0 left-0 bg-primary/20 transition-[width] duration-150" style={{ width: `${pct}%` }} />}
          <span className="relative inline-flex items-center gap-2">
            {uploading && <Spinner className="h-4 w-4" />}
            {uploading && progress !== undefined ? `Uploading ${pct}%` : children}
          </span>
        </button>
      </>
    );
  }
);
UploadButton.displayName = "UploadButton";
export { UploadButton };
