"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface IntercomContactRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  unit?: string;
  name?: string;
  onCall?: () => void;
}

/** Intercom contact row: a unit and resident name with a call action. */
export const IntercomContactRow = React.forwardRef<HTMLDivElement, IntercomContactRowProps>(function IntercomContactRow(
  { className, unit = "Flat 6A", name = "Kavitha Menon", onCall, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-16 shrink-0 rounded-md border border-border bg-muted py-1 text-center text-sm font-bold tabular-nums text-foreground">{unit.replace("Flat ", "")}</span>
      <p className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">{name}</p>
      <button type="button" onClick={onCall} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", "border-primary bg-primary/10 text-primary", FOCUS_RING)}>Call</button>
    </div>
  );
});
