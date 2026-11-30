"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepFuelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fuels entries, each with its count. */
  fuels: ChimneysweepFuel[];
}

export interface ChimneysweepFuel {
  id: string;
  /** Fuel as written, such as Wood. */
  label: string;
  /** Calls on this fuel. */
  calls: number;
}

/** A fuels row. A flame mark for each fuel with its call count, the largest solid, and a line in words (Fuels 3 fuels, 14 calls, most Wood). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepFuelsRow = React.forwardRef<HTMLDivElement, ChimneysweepFuelsRowProps>(({ fuels, className, ...props }, ref) => {
  const total = fuels.reduce((a, x) => a + x.calls, 0);
  const top = Math.max(0, ...fuels.map((x) => x.calls));
  const most = fuels.find((x) => x.calls === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{fuels.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M12 3c4 5 6 8 6 12a6 6 0 01-12 0c0-3 2-5 3-8 1 2 2 3 3 3 0-3 0-5 0-7z" /></svg><span>{x.calls}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{fuels.length === 0 || !most || total === 0 ? "Fuels none booked" : `Fuels ${fuels.length} ${fuels.length === 1 ? "fuel" : "fuels"}, ${total} ${total === 1 ? "call" : "calls"}, most ${most.label}`}</p>
    </div>
  );
});
ChimneysweepFuelsRow.displayName = "ChimneysweepFuelsRow";

export { ChimneysweepFuelsRow };
