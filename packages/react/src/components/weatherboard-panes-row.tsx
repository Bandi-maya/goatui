"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardPanesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Panes clear. */
  clear: number;
  /** Panes in the shelter. */
  panes: number;
}


/** A shelter panes row. A pane for each pane in the shelter, solid for one clear and an outline with a cross for one not, and a line in words (Panes 3 of 4 panes clear). Counts are props from the board, display only, nothing is advised. */
const WeatherboardPanesRow = React.forwardRef<HTMLDivElement, WeatherboardPanesRowProps>(({ clear, panes, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(panes, 24) }, (_, i) => (<li key={i} className={cn("flex h-10 w-8 items-center justify-center rounded-sm border-2 border-foreground", i < clear ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < clear ? null : (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Panes ${clear} of ${panes} panes clear`}</p>
    </div>
  );
});
WeatherboardPanesRow.displayName = "WeatherboardPanesRow";

export { WeatherboardPanesRow };
