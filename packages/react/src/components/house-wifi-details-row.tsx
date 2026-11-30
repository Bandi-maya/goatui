"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HouseWifiDetailsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  network?: string;
  note?: string;
  online?: boolean;
}

/** House wifi details row: the network name and provider note with an online or offline badge. No password is shown. */
export const HouseWifiDetailsRow = React.forwardRef<HTMLDivElement, HouseWifiDetailsRowProps>(function HouseWifiDetailsRow(
  { className, network = "Flat 12 Fibre", note = "Provider router in the hallway cupboard", online = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{network}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", online ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive")}>{online ? "Online" : "Offline"}</span>
    </div>
  );
});
