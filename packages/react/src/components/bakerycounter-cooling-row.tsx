"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterCoolingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cooling racks with their state. */
  racks: BakerycounterRack[];
}

export interface BakerycounterRack {
  id: string;
  /** Rack as written. */
  label: string;
  /** True when the rack has cooled. */
  cool: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A cooling racks row. A cell for each rack, the word cool with a tick on a solid cell and the word cooling with a ring on a dashed one, and a line in words (Cooling 3 racks, 2 cool, 1 cooling). States are props from the desk, nothing is advised. */
const BakerycounterCoolingRow = React.forwardRef<HTMLDivElement, BakerycounterCoolingRowProps>(({ racks, className, ...props }, ref) => {
  const c = racks.filter((r) => r.cool).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{racks.map((r) => (<li key={r.id} className={cn("flex min-w-20 flex-col gap-0.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", r.cool ? "bg-foreground text-background" : "border-dashed text-foreground")}><span>{r.label}</span><span className="flex items-center gap-1">{r.cool ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{r.cool ? "cool" : "cooling"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{racks.length === 0 ? "Cooling none on racks" : `Cooling ${plural(racks.length, "rack")}, ${c} cool, ${racks.length - c} cooling`}</p>
    </div>
  );
});
BakerycounterCoolingRow.displayName = "BakerycounterCoolingRow";

export { BakerycounterCoolingRow };
