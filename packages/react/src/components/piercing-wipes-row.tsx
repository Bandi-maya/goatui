"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingWipesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wipe-downs logged with the hour of the day. */
  wipes: PiercingWipe[];
  /** First hour on the line. Defaults to 9. */
  from?: number;
  /** Last hour on the line. Defaults to 18. */
  to?: number;
}

export interface PiercingWipe {
  id: string;
  /** Time as written, such as 14:00. */
  label: string;
  /** Hour of the day, for example 14.5 for 14:30. */
  hour: number;
}

/** A wipe-down times row. A line from the first to the last hour of the day with a dot at each logged wipe-down and the hours at the ends, and a line in words (Wipes 5 logged, last 14:00). Times are props from the desk, display only, nothing is advised. */
const PiercingWipesRow = React.forwardRef<HTMLDivElement, PiercingWipesRowProps>(({ wipes, from = 9, to = 18, className, ...props }, ref) => {
  const span = Math.max(1, to - from);
  const last = wipes.reduce<PiercingWipe | null>((a, w) => (a === null || w.hour > a.hour ? w : a), null);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="px-2 text-xs font-bold tabular-nums text-foreground">
        <div className="relative h-5 border-b-2 border-foreground">{wipes.map((w) => (<span key={w.id} className="absolute top-0.5 -ml-1.5 h-3 w-3 rounded-full border-2 border-foreground bg-foreground" style={{ left: `${Math.min(100, Math.max(0, ((w.hour - from) / span) * 100))}%` }} />))}</div>
        <div className="mt-0.5 flex justify-between"><span>{`${from}:00`}</span><span>{`${to}:00`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{last ? `Wipes ${wipes.length} logged, last ${last.label}` : "Wipes none logged"}</p>
    </div>
  );
});
PiercingWipesRow.displayName = "PiercingWipesRow";

export { PiercingWipesRow };
