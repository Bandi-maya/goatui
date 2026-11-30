"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SlopeWeatherRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  weather?: string;
  note?: string;
  clear?: boolean;
}

/** Slope weather row: the summit weather and whether it is clear. */
export const SlopeWeatherRow = React.forwardRef<HTMLDivElement, SlopeWeatherRowProps>(function SlopeWeatherRow(
  { className, weather = "Summit: light snow, minus 4", note = "Updated at 8 AM", clear = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{weather}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", clear ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary")}>{clear ? "Clear" : "Snowing"}</span>
    </div>
  );
});
