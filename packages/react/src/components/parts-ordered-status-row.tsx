"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PartsOrderStatus = "ordered" | "dispatched" | "arrived" | "delayed";

export interface PartsOrderedStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  part?: string;
  status?: PartsOrderStatus;
  eta?: string;
}

const TONE: Record<PartsOrderStatus, string> = {
  ordered: "border-border bg-muted text-muted-foreground",
  dispatched: "border-primary/40 bg-primary/10 text-primary",
  arrived: "border-success/40 bg-success/10 text-success",
  delayed: "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Parts ordered status row: a part for the job with its supply state and expected date. */
export const PartsOrderedStatusRow = React.forwardRef<HTMLDivElement, PartsOrderedStatusRowProps>(function PartsOrderedStatusRow(
  { className, part = "Alternator, 90 A, genuine", status = "dispatched", eta = "Arrives Tue 2 Dec", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{part}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{eta}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium capitalize", TONE[status])}>{status}</span>
    </div>
  );
});
