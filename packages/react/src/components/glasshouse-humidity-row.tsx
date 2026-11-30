"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseHumidityRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Readings checked. */
  checked: number;
  /** Readings to check. */
  readings: number;
}


/** A humidity row. A droplet for each reading to check, solid with a tick for one checked and an outline for one waiting, and a line in words (Humidity 5 of 8 readings checked). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseHumidityRow = React.forwardRef<HTMLDivElement, GlasshouseHumidityRowProps>(({checked, readings, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(readings, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < checked ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < checked ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2 C10 2 4 9 4 12.5 A6 6 0 0 0 16 12.5 C16 9 10 2 10 2 Z" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Humidity ${checked} of ${readings} readings checked`}</p>
    </div>
  );
});
GlasshouseHumidityRow.displayName = "GlasshouseHumidityRow";

export { GlasshouseHumidityRow };
