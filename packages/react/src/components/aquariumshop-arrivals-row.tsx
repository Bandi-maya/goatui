"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopArrivalsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Delivery boxes with whether each is checked in. */
  boxes: AquariumshopBox[];
}

export interface AquariumshopBox {
  id: string;
  /** Box as written. */
  label: string;
  /** True when the box is checked in. */
  checked: boolean;
}

/** A delivery boxes row. A box tile for each delivery, solid with a tick and the word in when checked in and an outline with the word waiting when not, and a line in words (Arrivals 2 of 3 boxes checked in). States are props from the counter, nothing is advised. */
const AquariumshopArrivalsRow = React.forwardRef<HTMLDivElement, AquariumshopArrivalsRowProps>(({ boxes, className, ...props }, ref) => {
  const n = boxes.filter((b) => b.checked).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{boxes.map((b) => (<li key={b.id} className={cn("flex items-center gap-1.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", b.checked ? "bg-foreground text-background" : "bg-card text-foreground")}>{b.checked ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}<span>{b.label}</span><span className="ml-auto font-semibold">{b.checked ? "in" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{boxes.length === 0 ? "Arrivals none listed" : `Arrivals ${n} of ${boxes.length} boxes checked in`}</p>
    </div>
  );
});
AquariumshopArrivalsRow.displayName = "AquariumshopArrivalsRow";

export { AquariumshopArrivalsRow };
