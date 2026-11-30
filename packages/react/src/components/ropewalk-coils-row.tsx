"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkCoilsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coil lengths with the finished coils in stock. */
  lengths: RopewalkCoil[];
}

export interface RopewalkCoil {
  id: string;
  /** Length as written, such as 50 m. */
  label: string;
  /** Coils in stock. */
  coils: number;
}

/** A finished coils row. A tile for each length with a nested ring mark and the count, solid when in stock and an outline marked none when out, and a line in words (Coils 2 of 3 lengths in stock). Counts are props from the yard, display only, nothing is advised. */
const RopewalkCoilsRow = React.forwardRef<HTMLDivElement, RopewalkCoilsRowProps>(({ lengths, className, ...props }, ref) => {
  const n = lengths.filter((l) => l.coils > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-2 text-xs font-bold tabular-nums">{lengths.map((l) => (<li key={l.id} className={cn("flex flex-col items-center gap-1 rounded-md border-2 border-foreground py-2", l.coils > 0 ? "bg-foreground text-background" : "bg-card text-foreground")}><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></svg><span>{l.label}</span><span className="font-semibold">{l.coils > 0 ? l.coils : "none"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{lengths.length === 0 ? "Coils none listed" : `Coils ${n} of ${lengths.length} lengths in stock`}</p>
    </div>
  );
});
RopewalkCoilsRow.displayName = "RopewalkCoilsRow";

export { RopewalkCoilsRow };
