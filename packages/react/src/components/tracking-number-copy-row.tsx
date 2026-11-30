"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface TrackingNumberCopyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  carrier?: string;
  number?: string;
  onCopyNumber?: (number: string) => void;
}

/** Tracking number copy row: carrier and tracking number with a copy action. */
export const TrackingNumberCopyRow = React.forwardRef<HTMLDivElement, TrackingNumberCopyRowProps>(function TrackingNumberCopyRow(
  { className, carrier = "SwiftPost", number = "SP 4821 7730 19 IN", onCopyNumber, ...props }, ref
) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{carrier}</p>
        <p className="break-all text-sm font-semibold tabular-nums text-foreground">{number}</p>
      </div>
      <button type="button" onClick={() => { setCopied(true); onCopyNumber?.(number); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", copied ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{copied ? "Copied" : "Copy"}</button>
    </div>
  );
});
