"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterFourRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Players in the group. */
  players: number;
  /** Places in a group. */
  places?: number;
}


/** A group of four row. A square for each place with a ball dot in each taken one, and a line in words (Group 3 of 4 players, 1 place left, or Group 4 of 4 players, full). Places default to four. Counts are props from the hut, nothing is advised. */
const GolfstarterFourRow = React.forwardRef<HTMLDivElement, GolfstarterFourRowProps>(({ players, places = 4, className, ...props }, ref) => {
  const p = Math.min(players, places);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-2">{Array.from({ length: places }, (_, i) => (<span key={i} className={cn("inline-flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground", i < p ? "bg-card" : "border-dashed bg-card")}>{i < p ? <span className="h-3 w-3 rounded-full bg-foreground" /> : null}</span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{p >= places ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{p >= places ? `Group ${places} of ${places} players, full` : `Group ${p} of ${places} players, ${places - p} ${places - p === 1 ? "place" : "places"} left`}</p>
    </div>
  );
});
GolfstarterFourRow.displayName = "GolfstarterFourRow";

export { GolfstarterFourRow };
