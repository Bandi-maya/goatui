"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerLapseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items past term, counted by how long past. */
  bands: PawnbrokerLapse[];
}

export interface PawnbrokerLapse {
  id: string;
  /** Band as written, such as 1 to 30 d. */
  label: string;
  /** Items in this band. */
  items: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A past term row. A column for each band with the label under it and the count over it, and a line in words (Lapse 7 items past term in 3 bands). Counts are props from the desk, nothing is advised. */
const PawnbrokerLapseRow = React.forwardRef<HTMLDivElement, PawnbrokerLapseRowProps>(({ bands, className, ...props }, ref) => {
  const top = Math.max(1, ...bands.map((b) => b.items));
  const total = bands.reduce((a, b) => a + b.items, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-3 text-xs font-bold tabular-nums text-foreground">{bands.map((b) => (<li key={b.id} className="flex flex-1 flex-col items-center gap-1"><span>{b.items}</span><span className="flex h-14 w-full items-end"><span className="block w-full rounded-md border-2 border-foreground bg-foreground" style={{ height: `${Math.max(6, (b.items / top) * 100)}%` }} /></span><span className="text-center">{b.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bands.length === 0 ? "Lapse none past term" : `Lapse ${plural(total, "item")} past term in ${plural(bands.length, "band")}`}</p>
    </div>
  );
});
PawnbrokerLapseRow.displayName = "PawnbrokerLapseRow";

export { PawnbrokerLapseRow };
