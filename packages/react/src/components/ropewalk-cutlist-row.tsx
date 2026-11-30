"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkCutlistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cut to length orders with where each stands. */
  orders: RopewalkCut[];
}

export type RopewalkCutState = "waiting" | "cut" | "shipped";

export interface RopewalkCut {
  id: string;
  /** Order as written, such as 12 m x 3. */
  label: string;
  /** Where the order stands. */
  state: RopewalkCutState;
}

/** A cut to length orders row. A line for each order with a mark and the word waiting, cut or shipped, an outline for waiting, a heavy outline for cut and solid for shipped, and a line in words (Cutlist 3 orders, 1 waiting, 1 cut, 1 shipped). States are props from the yard, display only, nothing is advised. */
const RopewalkCutlistRow = React.forwardRef<HTMLDivElement, RopewalkCutlistRowProps>(({ orders, className, ...props }, ref) => {
  const c = (s: RopewalkCutState) => orders.filter((o) => o.state === s).length;
  const look: Record<RopewalkCutState, string> = { waiting: "border-2 bg-card", cut: "border-4 bg-card", shipped: "border-2 bg-foreground" };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{orders.map((o) => (<li key={o.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className={cn("block h-4 w-4 shrink-0 rounded-md border-foreground", look[o.state])} /><span className="flex-1">{o.label}</span><span className="font-semibold">{o.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{orders.length === 0 ? "Cutlist none listed" : `Cutlist ${orders.length} ${orders.length === 1 ? "order" : "orders"}, ${c("waiting")} waiting, ${c("cut")} cut, ${c("shipped")} shipped`}</p>
    </div>
  );
});
RopewalkCutlistRow.displayName = "RopewalkCutlistRow";

export { RopewalkCutlistRow };
