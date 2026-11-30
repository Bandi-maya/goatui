"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ReturnLabelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  carrier?: string;
  validUntil?: string;
  onDownload?: () => void;
}

/** Return label row: the item being returned, the carrier, label expiry and a download action. */
export const ReturnLabelRow = React.forwardRef<HTMLDivElement, ReturnLabelRowProps>(function ReturnLabelRow(
  { className, item = "Trail running shoes, size 9", carrier = "SwiftPost", validUntil = "Label valid until 6 Dec", onDownload, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{carrier} · {validUntil}</p>
      </div>
      <button type="button" onClick={onDownload} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", "border-border bg-background text-foreground", FOCUS_RING)}>Download</button>
    </div>
  );
});
