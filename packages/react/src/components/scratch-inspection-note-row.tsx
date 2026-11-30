"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ScratchInspectionNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  panel?: string;
  note?: string;
  severity?: "none" | "light" | "deep";
}

/** Scratch inspection note row: what the pre wash walk round found on a panel, with a severity badge. */
export const ScratchInspectionNoteRow = React.forwardRef<HTMLDivElement, ScratchInspectionNoteRowProps>(function ScratchInspectionNoteRow(
  { className, panel = "Driver door", note = "Fine swirl marks, no paint damage", severity = "light", ...props }, ref
) {
  const labels = { none: "Clear", light: "Light marks", deep: "Deep scratch" } as const;
  const tone = { none: "border-success/40 bg-success/10 text-success", light: "border-warning/40 bg-warning/10 text-warning", deep: "border-destructive/40 bg-destructive/10 text-destructive" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{panel}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[severity])}>{labels[severity]}</span>
    </div>
  );
});
