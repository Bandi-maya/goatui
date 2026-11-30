"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardPanelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Panels posted. */
  posted: number;
  /** Panels on the board. */
  panels: number;
}


/** A board panels row. A panel for each panel on the board, solid with a tick for one posted and an outline for one empty, and a line in words (Panels 5 of 8 panels posted). Counts are props from the board, display only, nothing is advised. */
const WeatherboardPanelsRow = React.forwardRef<HTMLDivElement, WeatherboardPanelsRowProps>(({ posted, panels, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(panels, 24) }, (_, i) => (<li key={i} className={cn("flex h-9 w-8 items-center justify-center rounded-sm border-2 border-foreground", i < posted ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < posted ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Panels ${posted} of ${panels} panels posted`}</p>
    </div>
  );
});
WeatherboardPanelsRow.displayName = "WeatherboardPanelsRow";

export { WeatherboardPanelsRow };
