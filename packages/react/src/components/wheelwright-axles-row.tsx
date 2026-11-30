"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightAxlesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Axle lengths with the axles in stock. */
  lengths: WheelwrightAxle[];
}

export interface WheelwrightAxle {
  id: string;
  /** Length in centimetres. */
  cm: number;
  /** Axles in stock. */
  axles: number;
}

/** An axles row. A bar with a cap at each end for each length drawn to scale with the centimetres and count beside it, and a line in words (Axles 3 lengths, 11 axles, longest 200 cm). Counts are props from the yard, display only, nothing is advised. */
const WheelwrightAxlesRow = React.forwardRef<HTMLDivElement, WheelwrightAxlesRowProps>(({ lengths, className, ...props }, ref) => {
  const total = lengths.reduce((a, l) => a + l.axles, 0);
  const longest = Math.max(0, ...lengths.map((l) => l.cm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground">{lengths.map((l) => (<li key={l.id} className="flex items-center gap-2"><span className="flex items-center" style={{ width: `${Math.max(15, longest ? (l.cm / longest) * 62 : 15)}%` }}><span className="block h-5 w-1.5 rounded-sm bg-foreground" /><span className="block h-1.5 flex-1 border-y-2 border-foreground bg-card" /><span className="block h-5 w-1.5 rounded-sm bg-foreground" /></span><span className="ml-auto whitespace-nowrap">{l.cm} cm x{l.axles}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{lengths.length === 0 || total === 0 ? "Axles none in stock" : `Axles ${lengths.length} ${lengths.length === 1 ? "length" : "lengths"}, ${total} ${total === 1 ? "axle" : "axles"}, longest ${longest} cm`}</p>
    </div>
  );
});
WheelwrightAxlesRow.displayName = "WheelwrightAxlesRow";

export { WheelwrightAxlesRow };
