"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopRepairsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hats in for repair by kind. */
  repairs: HatshopRepair[];
}

export interface HatshopRepair {
  id: string;
  /** Repair kind as written. */
  label: string;
  /** Hats in for the repair. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A hat repairs row. A cell for each kind of repair with the count large and the kind under it, and a line in words (Repairs 4 hats, Reshape 2, Reline 1, Retrim 1). Counts are props from the desk, nothing is advised. */
const HatshopRepairsRow = React.forwardRef<HTMLDivElement, HatshopRepairsRowProps>(({ repairs, className, ...props }, ref) => {
  const total = repairs.reduce((a, r) => a + r.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-1.5">{repairs.map((r) => (<li key={r.id} className="rounded-md border-2 border-foreground px-2 py-1 text-center text-foreground"><p className="text-lg font-bold tabular-nums">{r.count}</p><p className="text-xs font-semibold">{r.label}</p></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Repairs ${plural(total, "hat")}, ${repairs.map((r) => `${r.label} ${r.count}`).join(", ")}`}</p>
    </div>
  );
});
HatshopRepairsRow.displayName = "HatshopRepairsRow";

export { HatshopRepairsRow };
