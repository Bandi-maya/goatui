"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperSightingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sightings entries, each with its count. */
  species: LockkeeperSighting[];
}

export interface LockkeeperSighting {
  id: string;
  /** Species as written, such as Heron. */
  label: string;
  /** Times seen this week. */
  seen: number;
}

/** A sightings row. A bird mark for each species with its count, the most seen solid, and a line in words (Sightings 3 species, 9 seen, most Heron). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperSightingsRow = React.forwardRef<HTMLDivElement, LockkeeperSightingsRowProps>(({ species, className, ...props }, ref) => {
  const total = species.reduce((a, x) => a + x.seen, 0);
  const top = Math.max(0, ...species.map((x) => x.seen));
  const most = species.find((x) => x.seen === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{species.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M4 13a7 5 0 0014 0a7 5 0 00-14 0zM18 11l4-2-1 5M8 18v3M12 18v3" /></svg><span>{x.seen}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{species.length === 0 || !most || total === 0 ? "Sightings none seen" : `Sightings ${species.length} ${species.length === 1 ? "species" : "species"}, ${total} ${total === 1 ? "sighting" : "sightings"}, most ${most.label}`}</p>
    </div>
  );
});
LockkeeperSightingsRow.displayName = "LockkeeperSightingsRow";

export { LockkeeperSightingsRow };
