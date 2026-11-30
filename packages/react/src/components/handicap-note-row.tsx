"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HandicapNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bowler name. */
  bowler: string;
  /** Bowler average pins per game. */
  average: number;
  /** League base score, from the league rules. */
  base: number;
  /** League percent of the gap, from the league rules. */
  percent: number;
}

/** A lane handicap note row. Bowler, average, and the handicap in words (Handicap 20 pins) worked from the league base and percent given as props, rounded down and never below zero. The rule text shows the sums. */
const HandicapNoteRow = React.forwardRef<HTMLDivElement, HandicapNoteRowProps>(({ bowler, average, base, percent, className, ...props }, ref) => {
  const hc = Math.max(0, Math.floor(((base - average) * percent) / 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{bowler}</p><p className="text-xs text-muted-foreground">Average {average}</p></div>
      <p role="status" className="text-xs font-semibold text-foreground">Handicap {hc} {hc === 1 ? "pin" : "pins"}</p>
      <p className="text-xs text-muted-foreground">{percent}% of ({base} minus {average}), rounded down, never below 0</p>
    </div>
  );
});
HandicapNoteRow.displayName = "HandicapNoteRow";

export { HandicapNoteRow };
