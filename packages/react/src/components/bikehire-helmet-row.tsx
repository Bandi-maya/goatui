"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireHelmetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Helmets handed out. */
  helmets: number;
  /** Riders in the group. */
  riders: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A helmet count row. One cell per rider with a tick when a helmet is handed out and a dashed cross when not, and a line in words (Helmets 2 for 3 riders, 1 short, or Helmets 3 for 3 riders). Counts are props from the kiosk, nothing is advised. */
const BikehireHelmetRow = React.forwardRef<HTMLDivElement, BikehireHelmetRowProps>(({ helmets, riders, className, ...props }, ref) => {
  const h = Math.min(helmets, riders);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", h < riders ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: riders }, (_, i) => (<span key={i} className={cn("flex h-6 flex-1 items-center justify-center rounded-md border-2 text-foreground", i < h ? "border-foreground bg-card" : "border-dashed border-warning bg-card")}>{i < h ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{h >= riders ? `Helmets ${h} for ${plural(riders, "rider")}` : `Helmets ${h} for ${plural(riders, "rider")}, ${riders - h} short`}</p>
    </div>
  );
});
BikehireHelmetRow.displayName = "BikehireHelmetRow";

export { BikehireHelmetRow };
