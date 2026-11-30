"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface StainTreatmentNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  garment?: string;
  note?: string;
  outcome?: "removed" | "faded" | "remains";
}

/** Stain treatment note row: what the cleaner found on a garment and the outcome so far. A status note only. */
export const StainTreatmentNoteRow = React.forwardRef<HTMLDivElement, StainTreatmentNoteRowProps>(function StainTreatmentNoteRow(
  { className, garment = "Cream silk blouse", note = "Mark on the left cuff, treated twice", outcome = "faded", ...props }, ref
) {
  const labels = { removed: "Removed", faded: "Faded", remains: "Remains" } as const;
  const tone = { removed: "border-success/40 bg-success/10 text-success", faded: "border-warning/40 bg-warning/10 text-warning", remains: "border-destructive/40 bg-destructive/10 text-destructive" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{garment}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[outcome])}>{labels[outcome]}</span>
    </div>
  );
});
