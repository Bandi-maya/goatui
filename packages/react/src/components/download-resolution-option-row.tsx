"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DownloadResolutionOptionRowProps extends Base {
  /** Option name, for example "Web size". */
  name: string;
  /** Dimensions text, for example "2048 px long edge". */
  dimensions: string;
  /** File size text. */
  fileSize?: string;
  /** True when the download is locked until the client pays. */
  locked?: boolean;
  onDownload?: () => void;
}

/** Download resolution option row. Says Locked until paid when locked. */
export const DownloadResolutionOptionRow = React.forwardRef<HTMLDivElement, DownloadResolutionOptionRowProps>(({ name, dimensions, fileSize, locked, onDownload, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{[dimensions, fileSize].filter(Boolean).join(" · ")}</p>
      </div>
      {locked ? <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted">Locked until paid</span> : onDownload && <button type="button" onClick={onDownload} aria-label={`Download ${name}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Download</button>}
    </div>
  );
});
DownloadResolutionOptionRow.displayName = "DownloadResolutionOptionRow";
