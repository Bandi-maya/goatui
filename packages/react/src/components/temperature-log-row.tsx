"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TemperatureLogRowProps extends React.HTMLAttributes<HTMLDivElement> {
  time?: string;
  /** Degrees Celsius. */
  tempC?: number;
  method?: "ear" | "forehead" | "armpit" | "rectal";
}

/** Temperature check log row: reading with method and fever tone. */
export const TemperatureLogRow = React.forwardRef<HTMLDivElement, TemperatureLogRowProps>(function TemperatureLogRow(
  { className, time = "6:40 PM", tempC = 37.2, method = "ear", ...props }, ref
) {
  const fever = tempC >= 38;
  const warm = !fever && tempC >= 37.5;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="w-16 shrink-0 text-xs tabular-nums text-muted-foreground">{time}</span>
      <span className={cn("shrink-0 text-base font-semibold tabular-nums", fever ? "text-destructive" : warm ? "text-warning" : "text-foreground")}>
        {tempC.toFixed(1)}&deg;C
      </span>
      <span className="min-w-0 flex-1 break-words text-xs capitalize text-muted-foreground">{method}</span>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", fever ? "bg-destructive/10 text-destructive" : warm ? "bg-warning/10 text-warning" : "bg-success/10 text-success")}>
        {fever ? "Fever" : warm ? "Slightly warm" : "Normal"}
      </span>
    </div>
  );
});
