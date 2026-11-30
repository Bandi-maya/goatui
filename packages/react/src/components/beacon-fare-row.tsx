"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconFare {
  id: string;
  /** Ticket kind as written, for example Adult. */
  label: string;
  /** Price of one ticket. */
  price: number;
}

export interface BeaconFareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ticket kinds and prices. */
  fares: BeaconFare[];
  /** Controlled counts by fare id. */
  counts?: Record<string, number>;
  /** Initial counts when uncontrolled. */
  defaultCounts?: Record<string, number>;
  /** Called with all counts when one changes. */
  onCountsChange?: (counts: Record<string, number>) => void;
  /** Most tickets in one order. */
  max?: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const STEP = "min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

/** A ticket mix row. One line for each ticket kind with its price and a stepper (Fewer, More) that stops at zero and at the most tickets in an order, and a line with the total (3 tickets, $34.00). Controlled or uncontrolled. Prices are props from the desk, nothing is charged. */
const BeaconFareRow = React.forwardRef<HTMLDivElement, BeaconFareRowProps>(({ fares, counts, defaultCounts, onCountsChange, max = 10, currency = "$", className, ...props }, ref) => {
  const [inner, setInner] = React.useState<Record<string, number>>(defaultCounts ?? {});
  const cur = counts ?? inner;
  const total = fares.reduce((a, f) => a + (cur[f.id] ?? 0), 0);
  const sum = fares.reduce((a, f) => a + (cur[f.id] ?? 0) * f.price, 0);
  const set = (id: string, n: number) => { const next = { ...cur, [id]: Math.max(0, n) }; if (counts === undefined) setInner(next); onCountsChange?.(next); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {fares.map((f) => { const n = cur[f.id] ?? 0; return (
          <li key={f.id} className="flex items-center justify-between gap-2">
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{f.label}</span><span className="block text-xs text-muted-foreground">{money(f.price, currency)} each</span></span>
            <span className="flex items-center gap-2"><button type="button" aria-label={`Fewer ${f.label}`} disabled={n <= 0} onClick={() => set(f.id, n - 1)} className={STEP}>-</button><span className="w-6 text-center text-sm font-semibold text-foreground">{n}</span><button type="button" aria-label={`More ${f.label}`} disabled={total >= max} onClick={() => set(f.id, n + 1)} className={STEP}>+</button></span>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total === 0 ? "No tickets" : `${plural(total, "ticket")}, ${money(sum, currency)}`}</p>
    </div>
  );
});
BeaconFareRow.displayName = "BeaconFareRow";

export { BeaconFareRow };
