"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PickupStatus = "preparing" | "ready" | "collected";

export interface PickupReadyTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Order number text, for example 47. */
  orderNo: string;
  /** What is in the order. */
  items: string;
  status: PickupStatus;
  /** Where to collect, for example Counter 2. */
  spot?: string;
  /** Shows an I am here button while the order is ready. */
  onArrive?: () => void;
}

const W: Record<PickupStatus, string> = { preparing: "Being made", ready: "Ready for pickup", collected: "Collected" };
const P: Record<PickupStatus, string> = { preparing: "M10 3a7 7 0 100 14 7 7 0 000-14zM10 6v4l3 2", ready: "M4 10.5l4 4 8-9", collected: "M4 10h12" };

/** An order pickup tile. A big order number, what is in it, and the state in words with its own icon: Being made, Ready for pickup (heavy border and filled) or Collected. */
const PickupReadyTile = React.forwardRef<HTMLDivElement, PickupReadyTileProps>(({ orderNo, items, status, spot, onArrive, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-sm rounded-md border-2 p-4", status === "ready" ? "border-foreground bg-card" : status === "preparing" ? "border-dashed border-foreground bg-card" : "border-border bg-muted", className)} {...props}>
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Order</p>
        <p className="text-4xl font-semibold tabular-nums text-foreground">{orderNo}</p>
      </div>
      <span role="status" className={cn("inline-flex h-8 items-center gap-1.5 rounded-md border-2 border-foreground px-2.5 text-sm font-semibold", status === "ready" ? "bg-foreground text-background" : "text-foreground")}>
        <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={P[status]} /></svg>{W[status]}
      </span>
    </div>
    <p className="mt-2 text-sm text-foreground">{items}</p>
    {spot && status === "ready" && <p className="text-sm font-semibold text-foreground">Collect at {spot}</p>}
    {onArrive && status === "ready" && <button type="button" onClick={onArrive} className="mt-3 inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">I am here</button>}
  </div>
));
PickupReadyTile.displayName = "PickupReadyTile";

export { PickupReadyTile };
