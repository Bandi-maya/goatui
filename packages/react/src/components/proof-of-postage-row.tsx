"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ProofOfPostageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  reference?: string;
  postedAt?: string;
  issued?: boolean;
}

/** Proof of postage row: a posting reference with when it was posted and whether a receipt was issued. */
export const ProofOfPostageRow = React.forwardRef<HTMLDivElement, ProofOfPostageRowProps>(function ProofOfPostageRow(
  { className, reference = "Receipt R-90312", postedAt = "Posted Mon 1 Dec, 11:20 AM", issued = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{reference}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{postedAt}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", issued ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{issued ? "Receipt issued" : "No receipt"}</span>
    </div>
  );
});
