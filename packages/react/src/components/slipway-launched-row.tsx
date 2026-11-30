"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayLaunchedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Launches in order. */
  launches: SlipwayLaunch[];
}

export interface SlipwayLaunch {
  id: string;
  /** Boat as written. */
  label: string;
  /** Launch time as written, such as 11:20. */
  time: string;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A launched today row. A numbered line for each launch in order with the boat and the time, and a line in words (Launched 3 boats, last Wren at 11:20, or Launched none). Times are props from the desk, nothing is advised. */
const SlipwayLaunchedRow = React.forwardRef<HTMLDivElement, SlipwayLaunchedRowProps>(({ launches, className, ...props }, ref) => {
  const last = launches[launches.length - 1];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-col gap-1">{launches.map((l, i) => (<li key={l.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-foreground text-xs font-bold">{i + 1}</span><span className="flex-1">{l.label}</span><span className="rounded-md bg-foreground px-1.5 text-xs font-bold tabular-nums text-card">{l.time}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{last ? `Launched ${plural(launches.length, "boat")}, last ${last.label} at ${last.time}` : "Launched none"}</p>
    </div>
  );
});
SlipwayLaunchedRow.displayName = "SlipwayLaunchedRow";

export { SlipwayLaunchedRow };
