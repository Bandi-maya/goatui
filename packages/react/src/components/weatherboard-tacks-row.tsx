"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardTacksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tacks in use. */
  inuse: number;
  /** Tacks in the tin. */
  tacks: number;
}


/** A tacks row. A round head for each tack in the tin, solid for one in use and an outline for one spare, and a line in words (Tacks 14 of 20 tacks in use). Counts are props from the board, display only, nothing is advised. */
const WeatherboardTacksRow = React.forwardRef<HTMLDivElement, WeatherboardTacksRowProps>(({ inuse, tacks, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(tacks, 24) }, (_, i) => (<li key={i} className={cn("block h-4 w-4 rounded-full border-2 border-foreground", i < inuse ? "bg-foreground" : "bg-card")} />))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tacks ${inuse} of ${tacks} tacks in use`}</p>
    </div>
  );
});
WeatherboardTacksRow.displayName = "WeatherboardTacksRow";

export { WeatherboardTacksRow };
