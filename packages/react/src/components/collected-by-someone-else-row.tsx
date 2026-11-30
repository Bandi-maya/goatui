"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CollectedBySomeoneElseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  relation?: string;
  tag?: string;
  verified?: boolean;
}

/** Collected by someone else row: who is collecting on the customer's behalf and whether their ID was checked. */
export const CollectedBySomeoneElseRow = React.forwardRef<HTMLDivElement, CollectedBySomeoneElseRowProps>(function CollectedBySomeoneElseRow(
  { className, name = "Ananya Reddy", relation = "Sister of the customer", tag = "Tag 20418", verified = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name}</p>
        <p className="break-words text-xs text-muted-foreground">{relation}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{tag}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", verified ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{verified ? "ID checked" : "Awaiting ID"}</span>
    </div>
  );
});
