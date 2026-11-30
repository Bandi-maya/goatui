"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbShelfItem {
  id: string;
  /** Bread as written, for example Sourdough. */
  name: string;
  /** Number baked today. */
  baked: number;
  /** Number left on the shelf. */
  left: number;
}

export interface CrumbShelfRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Breads on the counter shelf. */
  items: CrumbShelfItem[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A counter shelf row. Each bread with a bar for the part left of what was baked and the count in words (12 of 40 left, Nearly gone under a quarter, Sold out), with a tick, a dashed outline or a cross. A line counts the types still on the shelf (3 of 4 types on the shelf). Counts are props from the counter. */
const CrumbShelfRow = React.forwardRef<HTMLDivElement, CrumbShelfRowProps>(({ items, className, ...props }, ref) => {
  const on = items.filter((i) => i.left > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {items.map((i) => { const out = i.left <= 0; const low = !out && i.baked > 0 && i.left / i.baked < 0.25; return (
          <li key={i.id} className={cn("rounded-md border-2 px-2 py-1", out || low ? "border-dashed border-border" : "border-border")}>
            <div className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="text-sm font-semibold">{i.name}</span><span className="inline-flex items-center gap-1 font-semibold">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : !low ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{out ? "Sold out" : low ? `Nearly gone, ${i.left} of ${i.baked} left` : `${i.left} of ${i.baked} left`}</span></div>
            <div aria-hidden className="mt-1 h-2 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${i.baked > 0 ? Math.min(100, Math.round((i.left / i.baked) * 100)) : 0}%` }} /></div>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{on} of {plural(items.length, "type")} on the shelf</p>
    </div>
  );
});
CrumbShelfRow.displayName = "CrumbShelfRow";

export { CrumbShelfRow };
