"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopBagsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bags on one sale with the fish in each. */
  bags: AquariumshopBag[];
}

export interface AquariumshopBag {
  id: string;
  /** Bag as written, such as Bag 1. */
  label: string;
  /** Fish in the bag. */
  fish: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A sale bags row. A line for each bag with its label and a dot for each fish, and a line in words (Bags 3 bags, 14 fish). Counts are props from the counter, display only, nothing is advised. */
const AquariumshopBagsRow = React.forwardRef<HTMLDivElement, AquariumshopBagsRowProps>(({ bags, className, ...props }, ref) => {
  const total = bags.reduce((a, b) => a + b.fish, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{bags.map((b) => (<li key={b.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-12 shrink-0">{b.label}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(b.fish, 20) }, (_, i) => (<span key={i} className="h-3 w-3 rounded-full border-2 border-foreground bg-foreground" />))}</span><span className="shrink-0">{b.fish}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bags.length === 0 ? "Bags none on the sale" : `Bags ${plural(bags.length, "bag")}, ${total} fish`}</p>
    </div>
  );
});
AquariumshopBagsRow.displayName = "AquariumshopBagsRow";

export { AquariumshopBagsRow };
