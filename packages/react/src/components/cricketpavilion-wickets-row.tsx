"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionWicketsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wickets down. */
  down: number;
  /** Wickets in the innings. Defaults to 10. */
  total?: number;
}


/** A wickets down row. A cell for each wicket, crossed and solid when down and outlined when still in, and a line in words (Wickets 3 down, 7 left, or Wickets all out). Numbers are props from the desk, nothing is advised. */
const CricketpavilionWicketsRow = React.forwardRef<HTMLDivElement, CricketpavilionWicketsRowProps>(({ down, total = 10, className, ...props }, ref) => {
  const d = Math.min(down, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-7 flex-1 items-center justify-center rounded-md border-2 border-foreground", i < d ? "bg-foreground text-card" : "text-foreground")}>{i < d ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d >= total ? "Wickets all out" : `Wickets ${d} down, ${total - d} left`}</p>
    </div>
  );
});
CricketpavilionWicketsRow.displayName = "CricketpavilionWicketsRow";

export { CricketpavilionWicketsRow };
