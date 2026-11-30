"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface VoyageRoomUpgradeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  granted?: boolean;
}

/** Voyage room upgrade row: the upgrade and whether it is granted. */
export const VoyageRoomUpgradeRow = React.forwardRef<HTMLDivElement, VoyageRoomUpgradeRowProps>(function VoyageRoomUpgradeRow(
  { className, item = "Room upgrade, sea view", note = "Asked for at booking", granted = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", granted ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{granted ? "Granted" : "Not granted"}</span>
    </div>
  );
});
