"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MarketDay {
  /** Short day name, for example Sat. */
  day: string;
  /** Opening hours text, or omit when closed. */
  hours?: string;
}

export interface MarketDayTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  market: string;
  schedule: readonly MarketDay[];
  /** The day that is today, matching a day in the schedule. */
  today: string;
}

/** A market day schedule tile. One row per day, open days solid with their hours, closed days dashed and labelled Closed, and today marked with the word Today. A heading says if the market is open today. */
const MarketDayTile = React.forwardRef<HTMLDivElement, MarketDayTileProps>(({ market, schedule, today, className, ...props }, ref) => {
  const t = schedule.find((d) => d.day === today);
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{market}</p>
        <span className={cn("whitespace-nowrap rounded-md border-2 px-2 py-0.5 text-xs font-semibold", t?.hours ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground text-foreground")}>{t?.hours ? "Open today" : "Closed today"}</span>
      </div>
      <ul className="mt-2 flex flex-col gap-1">
        {schedule.map((d) => (
          <li key={d.day} className={cn("flex items-center gap-2 rounded-md border px-2 py-1.5 text-sm", d.hours ? "border-foreground text-foreground" : "border-dashed border-border text-muted-foreground", d.day === today && "ring-2 ring-ring ring-offset-1")}>
            <span className="w-10 font-semibold">{d.day}</span>
            <span className="flex-1 text-xs tabular-nums">{d.hours ?? "Closed"}</span>
            {d.day === today && <span className="text-xs font-semibold">Today</span>}
          </li>
        ))}
      </ul>
    </div>
  );
});
MarketDayTile.displayName = "MarketDayTile";

export { MarketDayTile };
