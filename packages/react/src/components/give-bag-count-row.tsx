"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GiveBagCountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  count?: string;
  note?: string;
  counted?: boolean;
}

/** Give bag count row: the number of donation bags and whether they are counted. */
export const GiveBagCountRow = React.forwardRef<HTMLDivElement, GiveBagCountRowProps>(function GiveBagCountRow(
  { className, count = "3 donation bags", note = "Counted by the volunteer at the door", counted = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{count}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", counted ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{counted ? "Counted" : "Not counted"}</span>
    </div>
  );
});
