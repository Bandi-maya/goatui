"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconLight {
  id: string;
  /** Lighthouse as written. */
  name: string;
  /** True once the passport is stamped for it. */
  visited: boolean;
}

export interface BeaconPassRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lighthouses on the passport. */
  lights: BeaconLight[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A lighthouse passport row. Each lighthouse as a cell, solid with a tick when visited and dashed when not, with its name, and a line counting them (3 of 6 lighthouses visited). Visits are props from the desk's stamps, nothing is awarded. */
const BeaconPassRow = React.forwardRef<HTMLDivElement, BeaconPassRowProps>(({ lights, className, ...props }, ref) => {
  const n = lights.filter((l) => l.visited).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="grid grid-cols-2 gap-2">
        {lights.map((l) => (
          <li key={l.id} className={cn("flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", l.visited ? "border-foreground" : "border-dashed border-border text-muted-foreground")}><span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2", l.visited ? "border-foreground bg-foreground text-background" : "border-dashed border-border bg-card")}>{l.visited ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span className="font-semibold">{l.name}<span className="sr-only">{l.visited ? ", visited" : ", not yet"}</span></span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(lights.length, "lighthouse")} visited</p>
    </div>
  );
});
BeaconPassRow.displayName = "BeaconPassRow";

export { BeaconPassRow };
