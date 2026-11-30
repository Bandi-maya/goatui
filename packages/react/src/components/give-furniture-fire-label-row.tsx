"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GiveFurnitureFireLabelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  present?: boolean;
}

/** Give furniture fire label row: the fire safety label on a furniture item and whether it is present. */
export const GiveFurnitureFireLabelRow = React.forwardRef<HTMLDivElement, GiveFurnitureFireLabelRowProps>(function GiveFurnitureFireLabelRow(
  { className, item = "Armchair with a fire label", note = "Label sewn under the cushion", present = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", present ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive")}>{present ? "Label present" : "Label missing"}</span>
    </div>
  );
});
