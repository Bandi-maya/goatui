"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SeedlingPottedOnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  potted?: boolean;
}

/** Seedling potted on row: the seedlings and whether they are potted on. */
export const SeedlingPottedOnRow = React.forwardRef<HTMLDivElement, SeedlingPottedOnRowProps>(function SeedlingPottedOnRow(
  { className, item = "Tomato seedlings, nine centimetre pots", note = "Moved from the plug tray", potted = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", potted ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{potted ? "Potted on" : "Not potted on"}</span>
    </div>
  );
});
