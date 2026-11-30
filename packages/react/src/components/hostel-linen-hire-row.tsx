"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HireItem {
  id: string;
  /** Item name, for example Towel. */
  name: string;
  /** Hire price. Zero reads Free. */
  price: number;
  /** Whether it is hired at the start. */
  hired?: boolean;
}

export interface HostelLinenHireRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Linen and towels on offer. */
  items: HireItem[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Called with the item id and whether it is now hired. */
  onHireChange?: (id: string, hired: boolean) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A linen and towel hire row. Each item as a checkbox button with its price and Hired or Not hired in words, and a total (Nothing hired, 2 items, $7.00). Items and prices are props. */
const HostelLinenHireRow = React.forwardRef<HTMLDivElement, HostelLinenHireRowProps>(({ items, currency = "$", onHireChange, className, ...props }, ref) => {
  const [on, setOn] = React.useState<Record<string, boolean>>(() => Object.fromEntries(items.map((i) => [i.id, !!i.hired])));
  const picked = items.filter((i) => on[i.id]);
  const total = picked.reduce((a, i) => a + i.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", picked.length > 0 ? "border-primary" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {items.map((i) => {
          const h = !!on[i.id];
          return <li key={i.id}><button type="button" role="checkbox" aria-checked={h} onClick={() => { setOn((o) => ({ ...o, [i.id]: !h })); onHireChange?.(i.id, !h); }} className="flex min-h-10 w-full items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", h ? "border-primary text-foreground" : "border-border")}>{h && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{i.name}, {i.price === 0 ? "free" : money(i.price, currency)}</span><span className="text-muted-foreground">{h ? "Hired" : "Not hired"}</span></span>
          </button></li>;
        })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{picked.length === 0 ? "Nothing hired" : `${picked.length} ${picked.length === 1 ? "item" : "items"}, ${money(total, currency)}`}</p>
    </div>
  );
});
HostelLinenHireRow.displayName = "HostelLinenHireRow";

export { HostelLinenHireRow };
