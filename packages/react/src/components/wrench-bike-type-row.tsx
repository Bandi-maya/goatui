"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WrenchBikeTypeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  bike?: string;
  note?: string;
  checkedIn?: boolean;
}

/** Wrench bike type row: the bike type brought in and whether it is checked in. */
export const WrenchBikeTypeRow = React.forwardRef<HTMLDivElement, WrenchBikeTypeRowProps>(function WrenchBikeTypeRow(
  { className, bike = "City hybrid, 21 speed", note = "Blue frame, rear rack fitted", checkedIn = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{bike}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", checkedIn ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{checkedIn ? "Checked in" : "Not checked in"}</span>
    </div>
  );
});
