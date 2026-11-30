"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioShowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Showcase as written, for example Autumn showcase. */
  showcase: string;
  /** Showcase date as written. */
  showcaseOn: string;
  /** Whole days until the showcase, from the parent. */
  daysToGo: number;
  /** Rehearsals attended. */
  attended: number;
  /** Rehearsals asked for. */
  required: number;
  /** Next rehearsal as written, for example Sat 12 Oct, 10:00. */
  nextRehearsal?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A showcase rehearsal row. The showcase and date, the days to go in words, one segment per rehearsal asked for (solid when attended) and a line with the count attended and the next rehearsal. Counts and days come from the parent. */
const StudioShowRow = React.forwardRef<HTMLDivElement, StudioShowRowProps>(({ showcase, showcaseOn, daysToGo, attended, required, nextRehearsal, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{showcase}</p><p className="text-xs text-muted-foreground">{showcaseOn}</p></div>
    <p className="text-xs font-semibold text-foreground">{daysToGo < 0 ? "Showcase is over" : daysToGo === 0 ? "Showcase is today" : `${plural(daysToGo, "day")} to go`}</p>
    <div aria-hidden className="mt-2 flex gap-1">{Array.from({ length: required }, (_, i) => <span key={i} className={cn("h-2 flex-1 rounded-sm border border-foreground", i < attended ? "bg-foreground" : "bg-card")} />)}</div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${attended} of ${required} rehearsals attended${nextRehearsal ? `, next ${nextRehearsal}` : ""}`}</p>
  </div>
));
StudioShowRow.displayName = "StudioShowRow";

export { StudioShowRow };
