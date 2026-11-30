"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TourPriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price per rider. */
  price: number;
  /** Deposit per rider, due now. Omit for no deposit. */
  deposit?: number;
  /** Most riders in a booking. Defaults to 8. */
  max?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled number of riders. */
  riders?: number;
  /** Initial number of riders when uncontrolled. Defaults to 2. */
  defaultRiders?: number;
  /** Called with the number of riders. */
  onRidersChange?: (riders: number) => void;
}

const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A tour price per rider row. A stepper for riders from one to the maximum, the price per rider, and the total written out with the deposit and the balance (2 riders, $1,180.00, deposit $200.00, balance $980.00). Prices are props, nothing is charged. */
const TourPriceRow = React.forwardRef<HTMLDivElement, TourPriceRowProps>(({ price, deposit, max = 8, currency = "$", riders, defaultRiders = 2, onRidersChange, className, ...props }, ref) => {
  const [n, set] = useCount(riders, defaultRiders, 1, max, onRidersChange);
  const total = price * n;
  const dep = deposit !== undefined ? deposit * n : undefined;
  const fmt = (v: number) => `${currency}${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="text-sm font-semibold text-foreground">{money(price, currency)} per rider</p><p role="status" className="text-xs font-semibold text-foreground">{n} {n === 1 ? "rider" : "riders"}, {fmt(total)}</p>{dep !== undefined && <p className="text-xs text-muted-foreground">Deposit {fmt(dep)}, balance {fmt(total - dep)}</p>}</div>
      <div className="flex items-center gap-2"><button type="button" aria-label="Fewer riders" disabled={n <= 1} onClick={() => set(n - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{n}</span><button type="button" aria-label="More riders" disabled={n >= max} onClick={() => set(n + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div>
    </div>
  );
});
TourPriceRow.displayName = "TourPriceRow";

export { TourPriceRow };
