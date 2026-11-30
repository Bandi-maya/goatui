"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterCardsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Scorecard pack items. */
  items: GolfstarterItem[];
}

export interface GolfstarterItem {
  id: string;
  /** Item as written. */
  label: string;
  /** Whether the item is handed over. */
  given: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A scorecard pack row. One line for each pack item with a tick when handed over and a ring when not yet, and a line in words (2 of 3 pack items handed over, or All 3 pack items handed over). States are props from the hut, nothing is advised. */
const GolfstarterCardsRow = React.forwardRef<HTMLDivElement, GolfstarterCardsRowProps>(({ items, className, ...props }, ref) => {
  const n = items.filter((c) => c.given).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{items.map((c) => (<li key={c.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", c.given ? "border-foreground" : "border-dashed border-border")}><span>{c.label}</span><span className="inline-flex items-center gap-1">{c.given ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{c.given ? "handed over" : "not yet"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === items.length ? `All ${plural(items.length, "pack item")} handed over` : `${n} of ${plural(items.length, "pack item")} handed over`}</p>
    </div>
  );
});
GolfstarterCardsRow.displayName = "GolfstarterCardsRow";

export { GolfstarterCardsRow };
