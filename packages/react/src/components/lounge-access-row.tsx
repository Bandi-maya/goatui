"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type LoungeAccess = "included" | "paid" | "none";

export interface LoungeAccessRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  lounge?: string;
  location?: string;
  hours?: string;
  access?: LoungeAccess;
  price?: string;
}

/** Lounge access row: a lounge, where it is and whether the passenger gets in free, for a fee or not at all. */
export const LoungeAccessRow = React.forwardRef<HTMLDivElement, LoungeAccessRowProps>(function LoungeAccessRow(
  { className, lounge = "Skyline Lounge", location = "Terminal 2, level 3, past gate B20", hours = "5 AM to 11 PM", access = "included", price = "$35 at the door", ...props }, ref
) {
  const label = access === "included" ? "Access included" : access === "paid" ? price : "No access";
  const tone = access === "included" ? "border-success/40 bg-success/10 text-success" : access === "paid" ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground";
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{lounge}</p>
        <p className="break-words text-xs text-muted-foreground">{location}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{hours}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone)}>{label}</span>
    </div>
  );
});
