"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallCrewRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Techs free for a call. */
  free: number;
  /** Techs on the roster. */
  techs: number;
}


/** A tech roster row. One round cell per tech, ringed when free and filled when on a job, and a line in words (Techs 3 of 5 free). Counts are props from the desk, nothing is advised. */
const DoorcallCrewRow = React.forwardRef<HTMLDivElement, DoorcallCrewRowProps>(({ free, techs, className, ...props }, ref) => {
  const f = Math.min(free, techs);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: techs }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-full border-2 border-foreground", i < f ? "bg-card" : "bg-foreground")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Techs ${f} of ${techs} free`}</p>
    </div>
  );
});
DoorcallCrewRow.displayName = "DoorcallCrewRow";

export { DoorcallCrewRow };
