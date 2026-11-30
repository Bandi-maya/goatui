"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PolicyDocumentDownloadRowProps extends Base {
  /** Document name, for example "Policy schedule 2026". */
  name: string;
  /** Type and size text, for example "PDF, 2.1 MB". */
  meta?: string;
  onDownload?: () => void;
}

/** Policy document row with a download button. */
export const PolicyDocumentDownloadRow = React.forwardRef<HTMLDivElement, PolicyDocumentDownloadRowProps>(({ name, meta, onDownload, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
        {meta && <p className="m-0 text-xs tabular-nums text-muted-foreground">{meta}</p>}
      </div>
      {onDownload && <button type="button" onClick={onDownload} aria-label={`Download ${name}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Download</button>}
    </div>
  );
});
PolicyDocumentDownloadRow.displayName = "PolicyDocumentDownloadRow";
