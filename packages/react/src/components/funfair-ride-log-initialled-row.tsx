"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FunfairRideLogInitialledRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  initialled?: boolean;
}

/** Funfair ride log initialled row: the ride log and whether it is initialled. */
export const FunfairRideLogInitialledRow = React.forwardRef<HTMLDivElement, FunfairRideLogInitialledRowProps>(function FunfairRideLogInitialledRow(
  { className, item = "Ride log, opening page", note = "Initialled by the operator", initialled = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", initialled ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{initialled ? "Initialled" : "Not initialled"}</span>
    </div>
  );
});
