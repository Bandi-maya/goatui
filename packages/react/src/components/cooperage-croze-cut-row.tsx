"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CooperageCrozeCutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  cut?: boolean;
}

/** Cooperage status row. The croze groove and its cutting status. */
export const CooperageCrozeCutRow = React.forwardRef<HTMLDivElement, CooperageCrozeCutRowProps>(function CooperageCrozeCutRow(
  { className, item = "Croze, cask A", note = "Head groove noted on the work card", cut = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", cut ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{cut ? "Cut" : "Not cut"}</span>
    </div>
  );
});
