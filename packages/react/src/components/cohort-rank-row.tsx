"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CohortRankRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rank: number;
  name: string;
  /** Points earned. */
  points: number;
  /** Places moved since last week. Positive is up. */
  change?: number;
  /** Marks the signed-in student. */
  you?: boolean;
}

/** A cohort leaderboard row. A rank badge (the top three are filled), the name with a You tag, points, and the weekly move in words with a chevron: Up 2, Down 1 or No change. */
const CohortRankRow = React.forwardRef<HTMLDivElement, CohortRankRowProps>(({ rank, name, points, change = 0, you, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center gap-3 rounded-md border-2 px-3 py-2", you ? "border-foreground bg-card" : "border-transparent", className)} {...props}>
    <span aria-label={`Rank ${rank}`} className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-sm font-semibold tabular-nums", rank <= 3 ? "bg-foreground text-background" : "text-foreground")}>{rank}</span>
    <p className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{name}{you && <span className="ml-2 rounded-sm border border-foreground px-1.5 py-0.5 text-xs">You</span>}</p>
    <p className="text-sm tabular-nums text-foreground">{points.toLocaleString("en-US")} pts</p>
    <span className="inline-flex w-20 shrink-0 items-center justify-end gap-0.5 whitespace-nowrap text-xs font-semibold text-foreground">
      {change !== 0 && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={change > 0 ? "M5 12l5-5 5 5" : "M5 8l5 5 5-5"} /></svg>}
      {change === 0 ? "No change" : change > 0 ? `Up ${change}` : `Down ${Math.abs(change)}`}
    </span>
  </div>
));
CohortRankRow.displayName = "CohortRankRow";

export { CohortRankRow };
