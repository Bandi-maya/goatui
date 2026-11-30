"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WrenchPuncturePatchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  wheel?: string;
  note?: string;
  patched?: boolean;
}

/** Wrench puncture patch row: the puncture noted on the bike and whether it is patched. */
export const WrenchPuncturePatchRow = React.forwardRef<HTMLDivElement, WrenchPuncturePatchRowProps>(function WrenchPuncturePatchRow(
  { className, wheel = "Rear tube, small puncture", note = "Found at the valve side", patched = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{wheel}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", patched ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{patched ? "Patched" : "Not patched"}</span>
    </div>
  );
});
