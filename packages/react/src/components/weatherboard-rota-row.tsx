"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardRotaRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days covered. */
  covered: number;
  /** Days on the rota. */
  days: number;
}


/** A volunteer rota row. A day cell for each day on the rota, solid with a tick for one covered and an outline for one open, and a line in words (Rota 5 of 7 days covered). Counts are props from the board, display only, nothing is advised. */
const WeatherboardRotaRow = React.forwardRef<HTMLDivElement, WeatherboardRotaRowProps>(({ covered, days, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(days, 24) }, (_, i) => (<li key={i} className={cn("flex h-8 w-8 items-center justify-center rounded-md border-2 border-foreground", i < covered ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < covered ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Rota ${covered} of ${days} days covered`}</p>
    </div>
  );
});
WeatherboardRotaRow.displayName = "WeatherboardRotaRow";

export { WeatherboardRotaRow };
