"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PoolShowerBeforeEntryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rule?: string;
  note?: string;
  inForce?: boolean;
}

/** Pool shower before entry row: the shower rule and whether the rule is in force. */
export const PoolShowerBeforeEntryRow = React.forwardRef<HTMLDivElement, PoolShowerBeforeEntryRowProps>(function PoolShowerBeforeEntryRow(
  { className, rule = "Shower before entry", note = "Showers are beside the changing village", inForce = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{rule}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", inForce ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{inForce ? "In force" : "Not in force"}</span>
    </div>
  );
});
