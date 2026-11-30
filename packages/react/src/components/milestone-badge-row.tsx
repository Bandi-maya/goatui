"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MilestoneBadgeRowProps extends React.HTMLAttributes<HTMLOListElement> {
  /** Current streak in days. */
  days: number;
  /** Day counts that earn a badge, lowest first. */
  milestones?: readonly number[];
}

/** A row of streak milestones. Earned ones are filled with a tick, the next one is dashed and says how many days are left, later ones are plain. Every state has words as well as a mark. */
const MilestoneBadgeRow = React.forwardRef<HTMLOListElement, MilestoneBadgeRowProps>(({ days, milestones = [3, 7, 30, 100], className, ...props }, ref) => {
  const next = milestones.find((m) => m > days);
  return (
    <ol ref={ref} className={cn("grid w-full max-w-md gap-1.5 rounded-md border border-border bg-card p-3", className)} style={{ gridTemplateColumns: `repeat(${Math.max(milestones.length, 1)}, minmax(0, 1fr))` }} {...props}>
      {milestones.map((m) => {
        const got = days >= m, isNext = m === next;
        return (
          <li key={m} className={cn("flex min-h-20 flex-col items-center justify-center gap-1 rounded-md border-2 px-1 py-2 text-center", got ? "border-foreground bg-foreground text-background" : isNext ? "border-dashed border-foreground text-foreground" : "border-border text-muted-foreground")}>
            <span aria-hidden className="flex h-6 w-6 items-center justify-center">{got ? <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <span className="h-3 w-3 rounded-full border-2 border-current" />}</span>
            <span className="text-xs font-semibold tabular-nums">{m} days</span>
            <span className="text-xs">{got ? "Earned" : isNext ? `${m - days} to go` : "Locked"}</span>
          </li>
        );
      })}
    </ol>
  );
});
MilestoneBadgeRow.displayName = "MilestoneBadgeRow";

export { MilestoneBadgeRow };
