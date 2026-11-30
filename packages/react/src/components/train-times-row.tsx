"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrainTimesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Departure time text. */
  departs: string;
  /** Arrival time text. */
  arrives: string;
  /** Departure station. */
  from: string;
  /** Arrival station. */
  to: string;
  /** Journey length text, for example 2 h 15 min. */
  duration: string;
  /** Whether it arrives the next day. */
  nextDay?: boolean;
}

/** A departure and arrival times row. Both times large with the stations under them, the journey length and Arrives next day in words when set. A plain frame, all values are props. */
const TrainTimesRow = React.forwardRef<HTMLDivElement, TrainTimesRowProps>(({ departs, arrives, from, to, duration, nextDay = false, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0"><p className="text-lg font-semibold text-foreground">{departs}</p><p className="break-words text-xs text-muted-foreground">{from}</p></div>
      <p className="shrink-0 pt-1 text-xs font-semibold text-foreground">{duration}</p>
      <div className="min-w-0 text-right"><p className="text-lg font-semibold text-foreground">{arrives}</p><p className="break-words text-xs text-muted-foreground">{to}</p></div>
    </div>
    <p className="sr-only">{`Departs ${departs} from ${from}, arrives ${arrives} at ${to}`}</p>
    {nextDay && <p className="mt-1 text-xs font-semibold text-foreground">Arrives next day</p>}
  </div>
));
TrainTimesRow.displayName = "TrainTimesRow";

export { TrainTimesRow };
