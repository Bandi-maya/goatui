"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PrescriptionTokenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  token?: string;
  note?: string;
  scanned?: boolean;
}

/** Prescription token row: the token reference and whether it has been scanned. */
export const PrescriptionTokenRow = React.forwardRef<HTMLDivElement, PrescriptionTokenRowProps>(function PrescriptionTokenRow(
  { className, token = "Token ending 4821", note = "Shown on the pharmacy app", scanned = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{token}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", scanned ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{scanned ? "Scanned" : "Not scanned"}</span>
    </div>
  );
});
