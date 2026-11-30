"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionDelayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Whether play is stopped. */
  stopped: boolean;
  /** Minutes of play lost so far. */
  minutesLost?: number;
}


/** A play delay row. Two bars for play stopped or a triangle for play on, with the word beside it and the minutes lost, and a line in words (Delay play stopped, 25 min lost, or Delay play on, none lost). The state is a prop from the desk, display only. */
const CricketpavilionDelayRow = React.forwardRef<HTMLDivElement, CricketpavilionDelayRowProps>(({ stopped, minutesLost = 0, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-center gap-3 border-border", className)} {...props}>
    <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 shrink-0 text-foreground" fill="currentColor">{stopped ? <><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></> : <path d="M8 5l11 7-11 7z" strokeLinejoin="round" />}</svg>
    <p role="status" className="text-sm font-bold text-foreground">{`Delay play ${stopped ? "stopped" : "on"}, ${minutesLost > 0 ? `${minutesLost} min lost` : "none lost"}`}</p>
  </div>
));
CricketpavilionDelayRow.displayName = "CricketpavilionDelayRow";

export { CricketpavilionDelayRow };
