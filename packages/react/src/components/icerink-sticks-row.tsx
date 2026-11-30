"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkSticksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sticks by rack number. */
  sticks: IcerinkStick[];
}

export interface IcerinkStick {
  id: string;
  /** Rack number as written. */
  label: string;
  /** Whether the stick is in the rack. */
  present: boolean;
}

/** A stick rack row. A numbered chip for each stick, solid when in the rack and dashed when out, and a line in words (Sticks 5 of 7 in rack, 2 out, or All 7 sticks in rack). States are props from the desk, nothing is advised. */
const IcerinkSticksRow = React.forwardRef<HTMLDivElement, IcerinkSticksRowProps>(({ sticks, className, ...props }, ref) => {
  const n = sticks.filter((s) => s.present).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{sticks.map((s) => (<li key={s.id} className={cn("inline-flex h-8 w-8 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold tabular-nums", s.present ? "bg-foreground text-card" : "border-dashed text-foreground")}>{s.label}</li>))}</ul>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{n >= sticks.length ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{n >= sticks.length ? `All ${sticks.length} sticks in rack` : `Sticks ${n} of ${sticks.length} in rack, ${sticks.length - n} out`}</p>
    </div>
  );
});
IcerinkSticksRow.displayName = "IcerinkSticksRow";

export { IcerinkSticksRow };
