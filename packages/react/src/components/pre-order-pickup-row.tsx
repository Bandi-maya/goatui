"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PreOrderPickupRowProps extends Base {
  /** Order summary, for example "2 kg tomatoes, 1 loaf". */
  order: string;
  /** Pickup time text. */
  pickupTime: string;
  status: "ready" | "packing" | "collected";
}

/** Pre-order pickup row. Says Ready, Packing or Collected. */
export const PreOrderPickupRow = React.forwardRef<HTMLDivElement, PreOrderPickupRowProps>(({ order, pickupTime, status, className, label, ...props }, ref) => {
  const names = { ready: "Ready", packing: "Packing", collected: "Collected" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? order}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">Pickup {pickupTime}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "ready" ? "bg-success/15" : status === "packing" ? "bg-primary/10" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
PreOrderPickupRow.displayName = "PreOrderPickupRow";
