"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TastingNotesCardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  wine?: string;
  notes?: string;
  vintage?: string;
}

/** Tasting notes card row: a wine with the host's tasting notes and its vintage, shown as a small card. */
export const TastingNotesCardRow = React.forwardRef<HTMLDivElement, TastingNotesCardRowProps>(function TastingNotesCardRow(
  { className, wine = "Estate Syrah", notes = "Blackberry, cracked pepper and a long dry finish", vintage = "2021", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-background px-3 py-2.5", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">{wine}</p>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">{vintage}</span>
      </div>
        <p className="break-words text-xs text-muted-foreground">{notes}</p>
    </div>
  );
});
