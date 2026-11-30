"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionBoundariesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fours hit. */
  fours: number;
  /** Sixes hit. */
  sixes: number;
}


/** A boundaries row. A square mark with the fours and a round mark with the sixes, each with its count, and the runs they made worked out, and a line in words (Boundaries 12 fours, 3 sixes, 66 runs). Counts are props from the desk, nothing is advised. */
const CricketpavilionBoundariesRow = React.forwardRef<HTMLDivElement, CricketpavilionBoundariesRowProps>(({ fours, sixes, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex gap-2 text-foreground"><span className="flex flex-1 items-center gap-2 rounded-md border-2 border-foreground px-2 py-1"><span className="h-4 w-4 rounded-md border-2 border-foreground bg-foreground" /><span className="text-base font-bold tabular-nums">{fours}</span><span className="text-xs font-semibold">fours</span></span><span className="flex flex-1 items-center gap-2 rounded-md border-2 border-foreground px-2 py-1"><span className="h-4 w-4 rounded-full border-2 border-foreground" /><span className="text-base font-bold tabular-nums">{sixes}</span><span className="text-xs font-semibold">sixes</span></span></div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Boundaries ${fours} fours, ${sixes} sixes, ${fours * 4 + sixes * 6} runs`}</p>
  </div>
));
CricketpavilionBoundariesRow.displayName = "CricketpavilionBoundariesRow";

export { CricketpavilionBoundariesRow };
