"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinBasketRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price of one skein. */
  price: number;
  /** Skeins from which the shop takes a percent off, as it states it. */
  discountFrom: number;
  /** Percent taken off at that count. */
  discountPct: number;
  /** Controlled count of skeins. */
  count?: number;
  /** Initial count when uncontrolled. */
  defaultCount?: number;
  /** Called with the count when it changes. */
  onCountChange?: (n: number) => void;
  /** Currency symbol. */
  currency?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const STEP = "min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

/** A skein basket row. A stepper (Fewer, More) that stops at zero, the price of one skein with the discount line (10% off from 5 skeins), and the total in words (4 skeins, $36.00, or 5 skeins, $40.50, 10% off). Controlled or uncontrolled. Prices and the discount are props from the shop, nothing is charged. */
const SkeinBasketRow = React.forwardRef<HTMLDivElement, SkeinBasketRowProps>(({ price, discountFrom, discountPct, count, defaultCount = 0, onCountChange, currency = "$", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultCount);
  const n = count ?? inner;
  const set = (v: number) => { const c = Math.max(0, v); if (count === undefined) setInner(c); onCountChange?.(c); };
  const off = n >= discountFrom && discountPct > 0;
  const total = n * price * (off ? 1 - discountPct / 100 : 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{money(price, currency)} a skein</span><span className="block text-xs text-muted-foreground">{discountPct}% off from {plural(discountFrom, "skein")}</span></span>
        <span className="flex items-center gap-2"><button type="button" aria-label="Fewer skeins" disabled={n <= 0} onClick={() => set(n - 1)} className={STEP}>-</button><span className="w-6 text-center text-sm font-semibold text-foreground">{n}</span><button type="button" aria-label="More skeins" onClick={() => set(n + 1)} className={STEP}>+</button></span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === 0 ? "Basket empty" : `${plural(n, "skein")}, ${money(total, currency)}${off ? `, ${discountPct}% off` : ""}`}</p>
    </div>
  );
});
SkeinBasketRow.displayName = "SkeinBasketRow";

export { SkeinBasketRow };
