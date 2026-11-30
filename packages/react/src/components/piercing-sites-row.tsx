"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingSitesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sites in the visit in order with whether each is done. */
  sites: PiercingSite[];
}

export interface PiercingSite {
  id: string;
  /** Site as written. */
  label: string;
  /** True when the site is done. */
  done: boolean;
}

/** A visit sites row. A numbered square for each site with its name, solid with a tick when done and an outline when not, and a line in words (Sites 3 of 5 done). States are props from the desk, nothing is advised. */
const PiercingSitesRow = React.forwardRef<HTMLDivElement, PiercingSitesRowProps>(({ sites, className, ...props }, ref) => {
  const n = sites.filter((s) => s.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-2">{sites.map((s, i) => (<li key={s.id} className="flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><span className={cn("flex h-8 w-8 items-center justify-center rounded-md border-2 border-foreground", s.done ? "bg-foreground text-background" : "bg-card")}>{s.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : i + 1}</span><span>{s.label}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sites.length === 0 ? "Sites none listed" : `Sites ${n} of ${sites.length} done`}</p>
    </div>
  );
});
PiercingSitesRow.displayName = "PiercingSitesRow";

export { PiercingSitesRow };
