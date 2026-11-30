"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StCloudOff, StRefresh } from "./states-shared";
import { OvX } from "./overlays-shared";

export interface UploadFailedRowProps extends React.HTMLAttributes<HTMLDivElement> {
  fileName?: string;
  fileSize?: string;
  reason?: string;
  onRetry?: () => void;
  onRemove?: () => void;
  retrying?: boolean;
}

const UploadFailedRow = React.forwardRef<HTMLDivElement, UploadFailedRowProps>(
  (
    { fileName = "export-final.zip", fileSize = "48 MB", reason = "Network error", onRetry, onRemove, retrying = false, className, ...props },
    ref,
  ) => (
    <div
      ref={ref}
      role="alert"
      className={cn("flex items-center gap-3 rounded-lg border border-destructive/40 bg-destructive/5 px-4 py-3", className)}
      {...props}
    >
      <span className="shrink-0 text-destructive"><StCloudOff /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-foreground">
          {fileName} <span className="font-normal text-muted-foreground">({fileSize})</span>
        </p>
        <p className="text-[11px] text-destructive">Upload failed: {reason}</p>
      </div>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          disabled={retrying}
          className="flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent disabled:opacity-50"
        >
          <StRefresh width={11} height={11} className={retrying ? "animate-spin" : undefined} />
          {retrying ? "Retrying..." : "Retry"}
        </button>
      ) : null}
      {onRemove ? (
        <button
          type="button"
          aria-label={`Remove ${fileName}`}
          onClick={onRemove}
          className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <OvX width={12} height={12} />
        </button>
      ) : null}
    </div>
  ),
);
UploadFailedRow.displayName = "UploadFailedRow";
export { UploadFailedRow };
