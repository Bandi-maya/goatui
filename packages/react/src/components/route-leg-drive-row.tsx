"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RouteLegDriveRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Start of the leg. */
  from: string;
  /** End of the leg. */
  to: string;
  /** Distance in km. */
  km: number;
  /** Drive time in minutes, from the parent's route plan. */
  minutes: number;
  /** Leg number, for example 2. */
  leg: number;
}

/** A route leg drive time row. Leg number, from and to with a chevron, the time as hours and minutes in large type, the distance, and a Long drive, take a break word (warning) above four hours. */
const RouteLegDriveRow = React.forwardRef<HTMLDivElement, RouteLegDriveRowProps>(({ from, to, km, minutes, leg, className, ...props }, ref) => {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  const long = minutes > 240;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", long ? "border-warning" : "border-border", className)} {...props}>
      <p className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-primary text-sm font-bold text-foreground" aria-label={`Leg ${leg}`}>{leg}</p>
      <div className="min-w-[8rem] flex-1">
        <p className="flex flex-wrap items-center gap-1 text-sm font-semibold text-foreground"><span className="break-words">{from}</span><svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg><span className="break-words">{to}</span></p>
        <p className="text-xs text-muted-foreground">{km} km</p>
        {long && <p role="status" className="mt-0.5 text-xs font-semibold text-foreground">Long drive, plan a break</p>}
      </div>
      <p className="shrink-0 whitespace-nowrap text-xl font-bold tabular-nums text-foreground">{h > 0 ? `${h} h ` : ""}{m} min</p>
    </div>
  );
});
RouteLegDriveRow.displayName = "RouteLegDriveRow";

export { RouteLegDriveRow };
