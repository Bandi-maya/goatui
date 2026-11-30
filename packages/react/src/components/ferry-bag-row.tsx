"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryBagItem {
  id: string;
  /** Item name, for example Large bag or Bicycle. */
  name: string;
  /** Fee for each. Zero reads Free. */
  fee: number;
  /** Most allowed. */
  max: number;
  /** Initial count. */
  count?: number;
}

export interface FerryBagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Luggage and bike items. */
  items: FerryBagItem[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Note from the operator, for example Bikes go on the car deck. */
  note?: string;
  /** Called with the item id and its new count. */
  onCountChange?: (id: string, count: number) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A luggage and bike row. Each item with its fee and a stepper that stops at the most allowed, then the items and fees added up in words (1 large bag, 2 bicycles, $16.00). Items, limits and fees are props, nothing is checked. */
const FerryBagRow = React.forwardRef<HTMLDivElement, FerryBagRowProps>(({ items, currency = "$", note, onCountChange, className, ...props }, ref) => {
  const [n, setN] = React.useState<Record<string, number>>(() => Object.fromEntries(items.map((i) => [i.id, i.count ?? 0])));
  const set = (i: FerryBagItem, v: number) => { const c = Math.min(i.max, Math.max(0, v)); setN((s) => ({ ...s, [i.id]: c })); onCountChange?.(i.id, c); };
  const picked = items.filter((i) => (n[i.id] ?? 0) > 0);
  const total = picked.reduce((a, i) => a + (n[i.id] ?? 0) * i.fee, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">{items.map((i) => { const c = n[i.id] ?? 0; return (
        <li key={i.id} className="flex items-center justify-between gap-2"><p className="min-w-0 text-sm font-semibold text-foreground">{i.name}<span className="block text-xs font-normal text-muted-foreground">{i.fee === 0 ? "Free" : `${money(i.fee, currency)} each`}, up to {i.max}</span></p><div className="flex items-center gap-2"><button type="button" aria-label={`Fewer ${i.name}`} disabled={c <= 0} onClick={() => set(i, c - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[2rem] text-center text-sm font-semibold text-foreground">{c}</span><button type="button" aria-label={`More ${i.name}`} disabled={c >= i.max} onClick={() => set(i, c + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div></li>); })}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{picked.length === 0 ? "Nothing added" : `${picked.map((i) => `${i.name} x${n[i.id]}`).join(", ")}, ${money(total, currency)}`}</p>
      {note && <p className="break-words text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
FerryBagRow.displayName = "FerryBagRow";

export { FerryBagRow };
