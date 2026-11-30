"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EventTicketSalesTileProps extends Base {
  sold: number;
  capacity: number;
}

/** Event ticket sales tile. Says Sold out or N left. */
export const EventTicketSalesTile = React.forwardRef<HTMLDivElement, EventTicketSalesTileProps>(({ sold, capacity, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Tickets"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{sold} of {capacity} sold</p>
      <div role="progressbar" aria-label="Tickets sold" aria-valuemin={0} aria-valuemax={capacity} aria-valuenow={Math.min(sold, capacity)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", sold >= capacity ? "bg-success" : "bg-primary")} style={{ width: `${capacity > 0 ? Math.min(100, Math.round((sold / capacity) * 100)) : 0}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{sold >= capacity ? "Sold out" : `${capacity - sold} left`}</p>
    </div>
  );
});
EventTicketSalesTile.displayName = "EventTicketSalesTile";
