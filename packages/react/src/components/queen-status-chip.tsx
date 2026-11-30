"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type QueenStatus = "seen" | "eggs-only" | "queenless" | "new-queen";

export interface QueenStatusChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Queen status from the last inspection. */
  status: QueenStatus;
  /** Queen age in years, shown when given. */
  ageYears?: number;
}

const Q: Record<QueenStatus, { word: string; cls: string }> = {
  seen: { word: "Queen seen", cls: "border-success" },
  "eggs-only": { word: "Eggs seen, queen not seen", cls: "border-primary" },
  queenless: { word: "Queenless", cls: "border-destructive" },
  "new-queen": { word: "New queen, not yet laying", cls: "border-warning" },
};

/** A queen status chip. The status in words (Queen seen, Eggs seen, queen not seen, Queenless, New queen, not yet laying) with a crown mark and a frame from the success, primary, destructive and warning tokens, plus the queen age when given. */
const QueenStatusChip = React.forwardRef<HTMLSpanElement, QueenStatusChipProps>(({ status, ageYears, className, ...props }, ref) => (
  <span ref={ref} role="status" className={cn("inline-flex max-w-full items-center gap-1.5 rounded-md border-2 bg-card px-1.5 py-0.5 text-xs font-semibold text-foreground", Q[status].cls, className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 15l-1-9 5 4 3-6 3 6 5-4-1 9zM3 17.5h14" /></svg>
    <span className="min-w-0 break-words">{Q[status].word}{ageYears !== undefined ? `, ${ageYears} ${ageYears === 1 ? "year" : "years"} old` : ""}</span>
  </span>
));
QueenStatusChip.displayName = "QueenStatusChip";

export { QueenStatusChip };
