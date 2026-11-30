"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SrsRatingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  onSelect?: (rating: "again" | "hard" | "good" | "easy") => void;
  intervals?: { again: string; hard: string; good: string; easy: string };
}

const RATINGS = [
  { key: "again", label: "Again", tone: "text-destructive" },
  { key: "hard", label: "Hard", tone: "text-warning" },
  { key: "good", label: "Good", tone: "text-success" },
  { key: "easy", label: "Easy", tone: "text-primary" },
] as const;

/** Spaced repetition rating buttons row: Again/Hard/Good/Easy with next intervals. */
export const SrsRatingRow = React.forwardRef<HTMLDivElement, SrsRatingRowProps>(function SrsRatingRow(
  { className, onSelect, intervals = { again: "1m", hard: "6h", good: "1d", easy: "4d" }, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("grid w-full max-w-sm grid-cols-4 gap-1.5", className)} role="group" aria-label="Rate this card" {...props}>
      {RATINGS.map((r) => (
        <button
          key={r.key}
          type="button"
          onClick={() => onSelect?.(r.key)}
          className={cn("rounded-lg border border-border bg-card px-1 py-2 text-center transition-colors hover:bg-muted", FOCUS_RING)}
        >
          <span className={cn("block text-sm font-medium", r.tone)}>{r.label}</span>
          <span className="block text-[10px] tabular-nums text-muted-foreground">{intervals[r.key]}</span>
        </button>
      ))}
    </div>
  );
});
