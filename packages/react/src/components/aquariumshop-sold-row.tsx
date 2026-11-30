"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopSoldRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days with fish sold. */
  days: AquariumshopSale[];
}

export interface AquariumshopSale {
  id: string;
  /** Day as written, such as Sat. */
  label: string;
  /** Fish sold. */
  sold: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A fish sold row. A column for each day sized by fish sold with the count over it and the best day solid, and a line in words (Sold 62 over 5 days, best Sat). Counts are props from the counter, display only, nothing is advised. */
const AquariumshopSoldRow = React.forwardRef<HTMLDivElement, AquariumshopSoldRowProps>(({ days, className, ...props }, ref) => {
  const top = Math.max(0, ...days.map((d) => d.sold));
  const total = days.reduce((a, d) => a + d.sold, 0);
  const best = days.find((d) => d.sold === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2 text-xs font-bold tabular-nums text-foreground">{days.map((d) => (<li key={d.id} className="flex flex-1 flex-col items-center gap-1"><span>{d.sold}</span><span className="flex h-12 w-full items-end"><span className={cn("block w-full rounded-md border-2 border-foreground", d === best ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(8, (d.sold / Math.max(1, top)) * 100)}%` }} /></span><span>{d.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{days.length === 0 || !best ? "Sold none yet" : `Sold ${total} over ${plural(days.length, "day")}, best ${best.label}`}</p>
    </div>
  );
});
AquariumshopSoldRow.displayName = "AquariumshopSoldRow";

export { AquariumshopSoldRow };
