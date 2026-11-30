"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbStandingOrder {
  id: string;
  /** Customer as written, for example Corner Cafe. */
  customer: string;
  /** Loaves in each delivery. */
  loaves: number;
  /** Days as written, for example Mon, Wed, Fri. */
  days: string;
  /** True while the order is paused. */
  paused?: boolean;
}

export interface CrumbStandingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Standing orders from regular customers. */
  orders: CrumbStandingOrder[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A standing orders row. Each regular customer with the loaves in a delivery and the days, and Paused with a dashed outline when paused. A line adds up the active ones (3 active standing orders, 42 loaves a delivery). Orders are props from the bakery's book, nothing is sent. */
const CrumbStandingRow = React.forwardRef<HTMLDivElement, CrumbStandingRowProps>(({ orders, className, ...props }, ref) => {
  const active = orders.filter((o) => !o.paused);
  const loaves = active.reduce((a, o) => a + o.loaves, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {orders.map((o) => (
          <li key={o.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", o.paused ? "border-dashed border-border text-muted-foreground" : "border-border")}><span className="min-w-0"><span className="block text-sm font-semibold">{o.customer}</span><span>{o.days}</span></span><span className="shrink-0 font-semibold">{o.paused ? "Paused" : plural(o.loaves, "loaf").replace("loafs", "loaves")}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{plural(active.length, "active standing order")}, {plural(loaves, "loaf").replace("loafs", "loaves")} a delivery</p>
    </div>
  );
});
CrumbStandingRow.displayName = "CrumbStandingRow";

export { CrumbStandingRow };
