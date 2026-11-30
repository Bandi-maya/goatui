"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintPickupsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pets ready for pickup, soonest first. */
  pickups: PawprintPickup[];
}

export interface PawprintPickup {
  id: string;
  /** Pet name. */
  label: string;
  /** Time as written, such as 16:10. */
  time: string;
}

/** A pickups row. A line for each pet ready with its name and the time it was ready, the first one solid, and a line in words (Pickups 3 ready, first Biscuit 16:10). Names and times are props from the desk, display only, nothing is advised. */
const PawprintPickupsRow = React.forwardRef<HTMLDivElement, PawprintPickupsRowProps>(({ pickups, className, ...props }, ref) => {
  const first = pickups[0];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold text-foreground">{pickups.map((p, i) => (<li key={p.id} className={cn("flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1", i === 0 ? "bg-foreground text-background" : "bg-card")}><svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="10" cy="10" r="7" /><path d="M10 6v4l3 2" /></svg><span className="min-w-0 flex-1 truncate">{p.label}</span><span className="tabular-nums">{p.time}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!first ? "Pickups none ready" : `Pickups ${pickups.length} ready, first ${first.label} ${first.time}`}</p>
    </div>
  );
});
PawprintPickupsRow.displayName = "PawprintPickupsRow";

export { PawprintPickupsRow };
