"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DairyparlourHerdBookEnteredRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  entered?: boolean;
}

/** Dairyparlour herd book entered row: the herd book and whether it is entered. */
export const DairyparlourHerdBookEnteredRow = React.forwardRef<HTMLDivElement, DairyparlourHerdBookEnteredRowProps>(function DairyparlourHerdBookEnteredRow(
  { className, item = "Herd book, daily yield", note = "Filled in at the end of milking", entered = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", entered ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{entered ? "Entered" : "Not entered"}</span>
    </div>
  );
});
