"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireLockersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lockers in use. */
  used: number;
  /** Lockers at the rink. */
  lockers: number;
}


/** A lockers in use row. A grid of door cells, filled when in use and dashed when free, and a line in words (Lockers 18 of 24 in use, 6 free, or Lockers 24 of 24 in use, none free). Counts are props from the counter, nothing is advised. */
const RinkhireLockersRow = React.forwardRef<HTMLDivElement, RinkhireLockersRowProps>(({ used, lockers, className, ...props }, ref) => {
  const u = Math.min(used, lockers);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="grid grid-cols-12 gap-1">{Array.from({ length: Math.min(lockers, 36) }, (_, i) => (<span key={i} className={cn("h-5 rounded-md border-2 border-foreground", i < u ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{u >= lockers ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{u >= lockers ? `Lockers ${lockers} of ${lockers} in use, none free` : `Lockers ${u} of ${lockers} in use, ${lockers - u} free`}</p>
    </div>
  );
});
RinkhireLockersRow.displayName = "RinkhireLockersRow";

export { RinkhireLockersRow };
