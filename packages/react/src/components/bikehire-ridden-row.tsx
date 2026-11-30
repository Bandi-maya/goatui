"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireRiddenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kilometres ridden. */
  km: number;
  /** Kilometres the hire lists as its cap. */
  capKm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));

/** A distance ridden row. A bar with a tick every five kilometres and the distance filled, and a line in words (Ridden 14 of 30 km, 16 left, or Ridden 34 km, 4 over the 30 km cap). The frame turns to the warning token past the cap. Distances are props from the kiosk, nothing is advised. */
const BikehireRiddenRow = React.forwardRef<HTMLDivElement, BikehireRiddenRowProps>(({ km, capKm, className, ...props }, ref) => {
  const over = km > capKm;
  const span = Math.max(km, capKm, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-5 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(km / span) * 100}%` }} />{Array.from({ length: Math.floor(span / 5) }, (_, i) => (<span key={i} className="absolute bottom-0 h-2 w-0.5 bg-foreground mix-blend-difference" style={{ left: `${(((i + 1) * 5) / span) * 100}%` }} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Ridden ${num(km)} km, ${num(km - capKm)} over the ${num(capKm)} km cap` : `Ridden ${num(km)} of ${num(capKm)} km, ${num(capKm - km)} left`}</p>
    </div>
  );
});
BikehireRiddenRow.displayName = "BikehireRiddenRow";

export { BikehireRiddenRow };
