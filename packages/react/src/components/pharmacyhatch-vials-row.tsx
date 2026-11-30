"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchVialsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Vials entries, each with its count. */
  sizes: PharmacyhatchVial[];
}

export interface PharmacyhatchVial {
  id: string;
  /** Vial size in millilitres. */
  ml: number;
  /** Vials in the drawer. */
  vials: number;
}

/** A vials row. A vial for each size drawn taller for a bigger size with the millilitres and count beside it, and a line in words (Vials 3 sizes, 30 vials, largest 50 ml). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchVialsRow = React.forwardRef<HTMLDivElement, PharmacyhatchVialsRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, x) => a + x.vials, 0);
  const top = Math.max(0, ...sizes.map((x) => x.ml));
  const most = sizes.find((x) => x.ml === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{sizes.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><span>x{x.vials}</span><span className="flex flex-col items-center" style={{ height: `${Math.max(20, top ? (x.ml / top) * 56 : 20)}px` }}><span className="block h-1.5 w-4 rounded-t-sm border-2 border-foreground bg-card" /><span className={cn("block w-6 flex-1 rounded-b-md border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} /></span><span>{x.ml} ml</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 || !most || total === 0 ? "Vials none in the drawer" : `Vials ${sizes.length} ${sizes.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "vial" : "vials"}, largest ${most.ml} ml`}</p>
    </div>
  );
});
PharmacyhatchVialsRow.displayName = "PharmacyhatchVialsRow";

export { PharmacyhatchVialsRow };
