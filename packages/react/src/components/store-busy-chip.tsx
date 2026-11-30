"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BusyLevel = "quiet" | "moderate" | "busy";

export interface StoreBusyChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  open: boolean;
  /** Closing time when open, opening time when closed, for example 7 pm. */
  time: string;
  /** How busy it is now. Ignored when closed. */
  level?: BusyLevel;
}

const L: Record<BusyLevel, { word: string; bars: number }> = { quiet: { word: "Quiet", bars: 1 }, moderate: { word: "Moderate", bars: 2 }, busy: { word: "Busy", bars: 3 } };

/** A store hours and busy level chip. Open until or Closed until in words, and three bars with the busy word beside them (Quiet, Moderate, Busy), so the level reads from the word and the count of filled bars, not colour. */
const StoreBusyChip = React.forwardRef<HTMLSpanElement, StoreBusyChipProps>(({ open, time, level = "quiet", className, ...props }, ref) => (
  <span ref={ref} role="status" className={cn("inline-flex min-h-8 items-center gap-2 rounded-md border-2 px-2.5 text-sm font-semibold text-foreground", open ? "border-foreground" : "border-dashed border-border text-muted-foreground", className)} {...props}>
    {open ? `Open until ${time}` : `Closed, opens ${time}`}
    {open && <>
      <span aria-hidden className="flex items-end gap-0.5">{[1, 2, 3].map((b) => <span key={b} className={cn("w-1.5 rounded-sm border border-foreground", b <= L[level].bars ? "bg-foreground" : "bg-transparent")} style={{ height: b * 5 + 3 }} />)}</span>
      {L[level].word}
    </>}
  </span>
));
StoreBusyChip.displayName = "StoreBusyChip";

export { StoreBusyChip };
