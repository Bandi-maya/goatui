"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryShearsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shear entries, each with its count. */
  shears: BasketryShear[];
}

export interface BasketryShear {
  id: string;
  /** Shear type as written, such as Garden. */
  label: string;
  /** Pairs in stock. */
  pairs: number;
}

/** A shears row. A pair of shears for each type with its count, the most solid, and a line in words (Shears 3 types, 5 pairs, most Garden). Counts are props from the bench, display only, nothing is advised. */
const BasketryShearsRow = React.forwardRef<HTMLDivElement, BasketryShearsRowProps>(({shears, className, ...props }, ref) => {
  const total = shears.reduce((a, x) => a + x.pairs, 0);
  const top = Math.max(0, ...shears.map((x) => x.pairs));
  const most = shears.find((x) => x.pairs === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{shears.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 13 L15 3 M14 13 L5 3" /><circle cx="5.5" cy="15" r="2.2" /><circle cx="14.5" cy="15" r="2.2" /></svg><span>{x.pairs}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{shears.length === 0 || !most || total === 0 ? "Shears none in stock" : `Shears ${shears.length} ${shears.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "pair" : "pairs"}, most ${most.label}`}</p>
    </div>
  );
});
BasketryShearsRow.displayName = "BasketryShearsRow";

export { BasketryShearsRow };
