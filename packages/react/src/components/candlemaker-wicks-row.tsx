"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerWicksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wicks in stock by size. */
  wicks: CandlemakerWick[];
}

export interface CandlemakerWick {
  id: string;
  /** Wick size as written. */
  label: string;
  /** Wicks in stock. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A wick stock row. A circle for each size with the count inside it, sized by the count, the size under it, and a line in words (Wicks 3 sizes, 120 in all). Counts are props from the desk, nothing is advised. */
const CandlemakerWicksRow = React.forwardRef<HTMLDivElement, CandlemakerWicksRowProps>(({ wicks, className, ...props }, ref) => {
  const total = wicks.reduce((a, w) => a + w.count, 0);
  const max = Math.max(1, ...wicks.map((w) => w.count));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap items-end gap-3">{wicks.map((w) => (<li key={w.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span className="flex items-center justify-center rounded-full border-2 border-foreground" style={{ width: `${28 + (w.count / max) * 20}px`, height: `${28 + (w.count / max) * 20}px` }}>{w.count}</span><span>{w.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{wicks.length === 0 ? "Wicks none in stock" : `Wicks ${plural(wicks.length, "size")}, ${total} in all`}</p>
    </div>
  );
});
CandlemakerWicksRow.displayName = "CandlemakerWicksRow";

export { CandlemakerWicksRow };
