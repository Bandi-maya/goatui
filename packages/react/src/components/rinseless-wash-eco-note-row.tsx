"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface RinselessWashEcoNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  method?: string;
  note?: string;
  litresSaved?: number;
}

/** Rinseless wash eco note row: how much water a waterless wash saves, with a note on the method. */
export const RinselessWashEcoNoteRow = React.forwardRef<HTMLDivElement, RinselessWashEcoNoteRowProps>(function RinselessWashEcoNoteRow(
  { className, method = "Rinseless wash", note = "Two buckets and microfibre, no hose needed", litresSaved = 120, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{method}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-success/40 bg-success/10 text-success")}>{`${litresSaved} L saved`}</span>
    </div>
  );
});
