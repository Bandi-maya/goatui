"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface RushweaverRushLengthsMeasuredRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  measured?: boolean;
}

/** Rushweaver rush lengths measured row: the rush lengths and whether it is measured. */
export const RushweaverRushLengthsMeasuredRow = React.forwardRef<HTMLDivElement, RushweaverRushLengthsMeasuredRowProps>(function RushweaverRushLengthsMeasuredRow(
  { className, item = "Rush lengths, two metre bundle", note = "Measured against the stick", measured = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", measured ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{measured ? "Measured" : "Not measured"}</span>
    </div>
  );
});
