"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolStationsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bait stations with their state. */
  stations: PestcontrolStation[];
}

export interface PestcontrolStation {
  id: string;
  /** Station as written. */
  label: string;
  /** State of the station. */
  state: "untouched" | "taken" | "missing";
}

/** A bait stations row. A tile for each station with the word untouched, taken or missing, a solid tile for taken, an outline for untouched and a heavy outline for missing, and a line in words (Stations 5, 3 untouched, 1 taken, 1 missing). States are props from the desk, nothing is advised. */
const PestcontrolStationsRow = React.forwardRef<HTMLDivElement, PestcontrolStationsRowProps>(({ stations, className, ...props }, ref) => {
  const c = (s: PestcontrolStation["state"]) => stations.filter((x) => x.state === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-1.5">{stations.map((s) => (<li key={s.id} className={cn("flex flex-col items-center rounded-md border-2 px-1 py-1 text-xs font-bold", s.state === "taken" ? "border-foreground bg-foreground text-background" : s.state === "missing" ? "border-4 border-foreground bg-card text-foreground" : "border-foreground bg-card text-foreground")}><span>{s.label}</span><span className="font-semibold">{s.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{stations.length === 0 ? "Stations none listed" : `Stations ${stations.length}, ${c("untouched")} untouched, ${c("taken")} taken, ${c("missing")} missing`}</p>
    </div>
  );
});
PestcontrolStationsRow.displayName = "PestcontrolStationsRow";

export { PestcontrolStationsRow };
