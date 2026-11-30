"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentLoadItem {
  id: string;
  /** Item as written, for example Tent. */
  name: string;
  /** Weight in grams. */
  grams: number;
}

export interface TentLoadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hire items in the pack. */
  items: TentLoadItem[];
  /** People sharing the carry. */
  people: number;
  /** Weight in grams each person is meant to carry, as the shop states it. */
  limitGrams: number;
}

const kg = (g: number) => (g >= 1000 ? `${Number((g / 1000).toFixed(1))} kg` : `${g} g`);
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A shared carry row. The pack items with their weights, a bar for the total, and the share for each person in words (6 kg total, 3 kg each for 2 people, under the 3.5 kg mark). The frame turns to the warning token over the mark. Weights and the mark are props from the shop, nothing is advised. */
const TentLoadRow = React.forwardRef<HTMLDivElement, TentLoadRowProps>(({ items, people, limitGrams, className, ...props }, ref) => {
  const total = items.reduce((a, i) => a + i.grams, 0);
  const n = Math.max(1, people);
  const each = total / n;
  const over = each > limitGrams;
  const cap = Math.max(limitGrams * n, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <ul className="flex flex-col gap-1">{items.map((i) => <li key={i.id} className="flex justify-between gap-2 text-xs text-foreground"><span>{i.name}</span><span className="font-semibold">{kg(i.grams)}</span></li>)}</ul>
      <div role="meter" aria-label="Pack weight" aria-valuemin={0} aria-valuemax={cap} aria-valuenow={total} className="relative mt-2 h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${cap > 0 ? (total / cap) * 100 : 0}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${cap > 0 ? ((limitGrams * n) / cap) * 100 : 0}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${kg(total)} total, ${kg(each)} each for ${n === 1 ? "1 person" : `${n} people`}, ${over ? `over the ${kg(limitGrams)} mark` : `under the ${kg(limitGrams)} mark`}`}</p>
    </div>
  );
});
TentLoadRow.displayName = "TentLoadRow";

export { TentLoadRow };
