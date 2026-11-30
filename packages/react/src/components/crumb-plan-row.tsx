"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbPlanItem {
  id: string;
  /** Bread as written. */
  name: string;
  /** Pieces planned. */
  count: number;
}

export interface CrumbPlanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tomorrow's bake plan. */
  items: CrumbPlanItem[];
  /** Pieces on one tray. */
  perTray: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A bake plan row. Each planned bread with its count and the trays it needs worked from the pieces on a tray (84 rolls, 4 trays), and a line with the totals (3 breads, 5 trays). Counts and the tray size are props, nothing is ordered or scheduled. */
const CrumbPlanRow = React.forwardRef<HTMLDivElement, CrumbPlanRowProps>(({ items, perTray, className, ...props }, ref) => {
  const trays = (n: number) => (perTray > 0 ? Math.ceil(n / perTray) : 0);
  const total = items.reduce((a, i) => a + trays(i.count), 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {items.map((i) => (
          <li key={i.id} className="flex items-center justify-between gap-2 border-b-2 border-dashed border-border pb-1 text-xs text-foreground"><span className="text-sm font-semibold">{i.name}</span><span className="font-semibold">{i.count} pieces, {plural(trays(i.count), "tray")}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{plural(items.length, "bread")}, {plural(total, "tray")} of {perTray}</p>
    </div>
  );
});
CrumbPlanRow.displayName = "CrumbPlanRow";

export { CrumbPlanRow };
