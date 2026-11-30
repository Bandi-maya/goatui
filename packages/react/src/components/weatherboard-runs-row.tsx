"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardRunsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bus runs done. */
  done: number;
  /** Bus runs today. */
  runs: number;
}


/** A bus runs row. A bus for each run today, solid with a tick for one done and an outline for one to come, and a line in words (Runs 6 of 9 runs done). Counts are props from the board, display only, nothing is advised. */
const WeatherboardRunsRow = React.forwardRef<HTMLDivElement, WeatherboardRunsRowProps>(({ done, runs, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(runs, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-md border-2 border-foreground", i < done ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < done ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : <span className="block h-0.5 w-5 bg-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Runs ${done} of ${runs} runs done`}</p>
    </div>
  );
});
WeatherboardRunsRow.displayName = "WeatherboardRunsRow";

export { WeatherboardRunsRow };
