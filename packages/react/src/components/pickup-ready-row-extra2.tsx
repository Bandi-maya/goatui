"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PickupReadyRowPropsExtra2 extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  vehicle?: string;
  plate?: string;
  note?: string;
  ready?: boolean;
}

/** Pickup ready row: a detailed car, its plate and whether it is ready at the forecourt. */
export const PickupReadyRowExtra2 = React.forwardRef<HTMLDivElement, PickupReadyRowPropsExtra2>(function PickupReadyRowExtra2(
  { className, vehicle = "Grey hatchback", plate = "KA 05 MN 4821", note = "Keys at the front desk", ready = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{vehicle}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{plate}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", ready ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{ready ? "Ready" : "Drying"}</span>
    </div>
  );
});
