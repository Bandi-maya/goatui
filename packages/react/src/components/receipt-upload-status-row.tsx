"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ReceiptUploadStatusRowProps extends Base {
  fileName: string;
  status: "uploading" | "uploaded" | "failed";
  onRetry?: () => void;
}

/** Receipt upload status row. Says Uploading, Uploaded or Upload failed. */
export const ReceiptUploadStatusRow = React.forwardRef<HTMLDivElement, ReceiptUploadStatusRowProps>(({ fileName, status, onRetry, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{label ?? fileName}</p>
      <span role="status" className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "uploaded" ? "bg-success/15" : status === "uploading" ? "bg-primary/10" : "bg-destructive/15")}>{status === "uploaded" ? "Uploaded" : status === "uploading" ? "Uploading" : "Upload failed"}</span>
      {onRetry && status === "failed" && <button type="button" onClick={onRetry} aria-label={`Retry upload of ${fileName}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Retry</button>}
    </div>
  );
});
ReceiptUploadStatusRow.displayName = "ReceiptUploadStatusRow";
