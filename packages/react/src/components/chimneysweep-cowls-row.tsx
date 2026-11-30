"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepCowlsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cowls entries, each with its count. */
  types: ChimneysweepCowl[];
}

export interface ChimneysweepCowl {
  id: string;
  /** Cowl type as written, such as Round. */
  label: string;
  /** Cowls in stock. */
  cowls: number;
}

/** A cowls row. A cap mark for each cowl type with its count, the largest solid, and a line in words (Cowls 3 types, 11 cowls, most Round). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepCowlsRow = React.forwardRef<HTMLDivElement, ChimneysweepCowlsRowProps>(({ types, className, ...props }, ref) => {
  const total = types.reduce((a, x) => a + x.cowls, 0);
  const top = Math.max(0, ...types.map((x) => x.cowls));
  const most = types.find((x) => x.cowls === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{types.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 16a9 8 0 0118 0zM8 16v4M16 16v4" /></svg><span>{x.cowls}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{types.length === 0 || !most || total === 0 ? "Cowls none in stock" : `Cowls ${types.length} ${types.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "cowl" : "cowls"}, most ${most.label}`}</p>
    </div>
  );
});
ChimneysweepCowlsRow.displayName = "ChimneysweepCowlsRow";

export { ChimneysweepCowlsRow };
