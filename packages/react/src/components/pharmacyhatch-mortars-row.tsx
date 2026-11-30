"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchMortarsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Mortars entries, each with its count. */
  methods: PharmacyhatchMortar[];
}

export interface PharmacyhatchMortar {
  id: string;
  /** Method as written, such as Pestle. */
  label: string;
  /** Preparations made up. */
  preps: number;
}

/** A made-up preparations row. A bowl mark for each method with its count, the largest solid, and a line in words (Mortars 2 methods, 5 preps, most Pestle). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchMortarsRow = React.forwardRef<HTMLDivElement, PharmacyhatchMortarsRowProps>(({ methods, className, ...props }, ref) => {
  const total = methods.reduce((a, x) => a + x.preps, 0);
  const top = Math.max(0, ...methods.map((x) => x.preps));
  const most = methods.find((x) => x.preps === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{methods.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 20" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M2 8h20c0 6-4 10-10 10S2 14 2 8z" /></svg><span>{x.preps}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{methods.length === 0 || !most || total === 0 ? "Mortars none made up" : `Mortars ${methods.length} ${methods.length === 1 ? "method" : "methods"}, ${total} ${total === 1 ? "prep" : "preps"}, most ${most.label}`}</p>
    </div>
  );
});
PharmacyhatchMortarsRow.displayName = "PharmacyhatchMortarsRow";

export { PharmacyhatchMortarsRow };
