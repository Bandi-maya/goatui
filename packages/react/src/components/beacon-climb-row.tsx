"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconLanding {
  id: string;
  /** Landing as written, for example Keeper's room. */
  name: string;
  /** Step number the landing is at. */
  at: number;
}

export interface BeaconClimbRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Total steps to the lamp room. */
  steps: number;
  /** Steps climbed so far. */
  climbed: number;
  /** Landings on the way up. */
  landings: BeaconLanding[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A tower climb row. A bar for the steps climbed with a mark at each landing, the landings listed with a tick once passed and a dashed outline to come, and a line in words (Step 84 of 217, 1 of 3 landings passed, or At the lamp room). Steps are props from the desk, nothing is tracked. */
const BeaconClimbRow = React.forwardRef<HTMLDivElement, BeaconClimbRowProps>(({ steps, climbed, landings, className, ...props }, ref) => {
  const pct = (n: number) => (steps > 0 ? Math.min(100, Math.max(0, (n / steps) * 100)) : 0);
  const passed = landings.filter((l) => climbed >= l.at).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="meter" aria-label="Steps climbed" aria-valuemin={0} aria-valuemax={steps} aria-valuenow={Math.min(climbed, steps)} className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${pct(climbed)}%` }} />{landings.map((l) => <span key={l.id} aria-hidden className="absolute -top-1 h-6 w-0.5 bg-foreground" style={{ left: `${pct(l.at)}%` }} />)}</div>
      <ul className="mt-2 flex flex-col gap-1">{landings.map((l) => <li key={l.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", climbed >= l.at ? "border-border" : "border-dashed border-border text-muted-foreground")}><span className="inline-flex items-center gap-1">{climbed >= l.at ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}<span className="font-semibold">{l.name}</span></span><span>step {l.at}</span></li>)}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{climbed <= 0 ? `Not started, ${steps} steps to the lamp room` : climbed >= steps ? "At the lamp room" : `Step ${climbed} of ${steps}, ${passed} of ${plural(landings.length, "landing")} passed`}</p>
    </div>
  );
});
BeaconClimbRow.displayName = "BeaconClimbRow";

export { BeaconClimbRow };
