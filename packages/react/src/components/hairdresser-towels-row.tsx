"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserTowelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Clean towels on the shelf. */
  clean: number;
  /** Used towels in the bin. */
  used: number;
}


/** A towels row. A small towel for each one, solid for clean and an outline for used, with the words under them, and a line in words (Towels 12 clean, 8 used). Counts are props from the desk, nothing is advised. */
const HairdresserTowelsRow = React.forwardRef<HTMLDivElement, HairdresserTowelsRowProps>(({ clean, used, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">
        <div className="flex items-center gap-2"><span className="w-12 shrink-0">clean</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(clean, 24) }, (_, i) => (<span key={i} className="h-3.5 w-5 rounded-md border-2 border-foreground bg-foreground" />))}</span><span className="shrink-0">{clean}</span></div>
        <div className="flex items-center gap-2"><span className="w-12 shrink-0">used</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(used, 24) }, (_, i) => (<span key={i} className="h-3.5 w-5 rounded-md border-2 border-foreground bg-card" />))}</span><span className="shrink-0">{used}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Towels ${clean} clean, ${used} used`}</p>
    </div>
  );
});
HairdresserTowelsRow.displayName = "HairdresserTowelsRow";

export { HairdresserTowelsRow };
