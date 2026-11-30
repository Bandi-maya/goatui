"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopSeriesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sheets of the series held in stock, as sheet numbers. */
  held: number[];
  /** Sheets in the whole series. */
  sheets: number;
}


/** A map series row. A numbered cell for each sheet in the series, solid when held and an outline when missing, and a line in words (Series 7 of 9 sheets held, missing 4 and 8). Sheet numbers are props from the counter, display only, nothing is advised. */
const MapshopSeriesRow = React.forwardRef<HTMLDivElement, MapshopSeriesRowProps>(({ held, sheets, className, ...props }, ref) => {
  const total = Math.min(sheets, 40);
  const have = (n: number) => held.includes(n);
  const missing = Array.from({ length: total }, (_, i) => i + 1).filter((n) => !have(n));
  const list = missing.length === 0 ? "" : `, missing ${missing.length === 1 ? missing[0] : `${missing.slice(0, -1).join(", ")} and ${missing[missing.length - 1]}`}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5 text-xs font-bold tabular-nums">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-8 w-6 items-center justify-center rounded-sm border-2 border-foreground", have(i + 1) ? "bg-foreground text-background" : "bg-card text-foreground")}>{i + 1}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Series ${total - missing.length} of ${sheets} ${sheets === 1 ? "sheet" : "sheets"} held${list}`}</p>
    </div>
  );
});
MapshopSeriesRow.displayName = "MapshopSeriesRow";

export { MapshopSeriesRow };
