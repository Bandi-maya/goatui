"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopReservedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fish reserved for customers with days held. */
  fish: AquariumshopHold[];
}

export interface AquariumshopHold {
  id: string;
  /** Fish as written. */
  label: string;
  /** Days held so far. */
  days: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A reserved fish row. A bar for each reservation sized by days held with the days beside it, and a line in words (Reserved 3 fish, longest 6 days). Days are props from the counter, display only, nothing is advised. */
const AquariumshopReservedRow = React.forwardRef<HTMLDivElement, AquariumshopReservedRowProps>(({ fish, className, ...props }, ref) => {
  const top = Math.max(0, ...fish.map((f) => f.days));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{fish.map((f) => (<li key={f.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-20 shrink-0">{f.label}</span><span className="h-3 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${top === 0 ? 0 : (f.days / top) * 100}%` }} /></span><span className="shrink-0">{`${f.days} d`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{fish.length === 0 ? "Reserved none held" : `Reserved ${plural(fish.length, "fish").replace("fishs", "fish")}, longest ${top} ${top === 1 ? "day" : "days"}`}</p>
    </div>
  );
});
AquariumshopReservedRow.displayName = "AquariumshopReservedRow";

export { AquariumshopReservedRow };
