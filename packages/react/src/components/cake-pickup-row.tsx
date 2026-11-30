"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CakePickupStatus = "ordered" | "ready" | "collected";

export interface CakePickupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Cake description. */
  cake: string;
  /** Bakery name. */
  bakery: string;
  /** Pickup day and time text. */
  pickup: string;
  status: CakePickupStatus;
  /** Called when Mark collected is pressed (only shown when ready). */
  onCollect?: () => void;
}

const W: Record<CakePickupStatus, string> = { ordered: "Ordered", ready: "Ready to collect", collected: "Collected" };

/** A cake order pickup row. The cake, bakery and pickup time, three steps drawn as filled segments with the status in words (Ordered, Ready to collect, Collected), and a Mark collected button that appears once it is ready. */
const CakePickupRow = React.forwardRef<HTMLDivElement, CakePickupRowProps>(({ cake, bakery, pickup, status, onCollect, className, ...props }, ref) => {
  const step = status === "ordered" ? 1 : status === "ready" ? 2 : 3;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", status === "ready" ? "border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{cake}</p>
        <p className="text-xs text-muted-foreground">{bakery}, {pickup}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span aria-hidden className="flex gap-1">{[1, 2, 3].map((i) => <span key={i} className={cn("h-2 w-5 rounded-sm border", i <= step ? "border-foreground bg-foreground" : "border-dashed border-border")} />)}</span>
          <span role="status" className="text-xs font-semibold text-foreground">{W[status]}</span>
        </div>
      </div>
      {status === "ready" && <button type="button" onClick={onCollect} className="min-h-10 shrink-0 rounded-md border-2 border-foreground bg-foreground px-3 text-xs font-semibold text-background transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Mark collected</button>}
    </div>
  );
});
CakePickupRow.displayName = "CakePickupRow";

export { CakePickupRow };
