"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopTailsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tail lengths with the tails in stock. */
  lengths: KiteshopTail[];
}

export interface KiteshopTail {
  id: string;
  /** Length in centimetres. */
  cm: number;
  /** Tails in stock. */
  tails: number;
}

/** A tail lengths row. A wavy tail for each length drawn longer as the length grows with the centimetres under it, and a line in words (Tails 3 lengths, 22 tails, longest 300 cm). Counts are props from the counter, display only, nothing is advised. */
const KiteshopTailsRow = React.forwardRef<HTMLDivElement, KiteshopTailsRowProps>(({ lengths, className, ...props }, ref) => {
  const total = lengths.reduce((a, l) => a + l.tails, 0);
  const longest = Math.max(0, ...lengths.map((l) => l.cm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{lengths.map((l) => (<li key={l.id} className="flex items-center gap-2"><svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className="h-3 shrink-0" style={{ width: `${Math.max(12, longest ? (l.cm / longest) * 60 : 12)}%` }} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M2 5 Q14 -1 26 5 T50 5 T74 5 T98 5" vectorEffect="non-scaling-stroke" /></svg><span className="ml-auto">{l.cm} cm x{l.tails}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{lengths.length === 0 || total === 0 ? "Tails none listed" : `Tails ${lengths.length} ${lengths.length === 1 ? "length" : "lengths"}, ${total} ${total === 1 ? "tail" : "tails"}, longest ${longest} cm`}</p>
    </div>
  );
});
KiteshopTailsRow.displayName = "KiteshopTailsRow";

export { KiteshopTailsRow };
