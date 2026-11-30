"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TourLuggageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fee per bag for the whole tour. Zero reads Free. */
  feePerBag: number;
  /** Weight limit text, for example Up to 18 kg a bag. */
  limit?: string;
  /** Most bags per rider. Defaults to 2. */
  maxBags?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled number of bags. Zero means no transfer. */
  bags?: number;
  /** Initial number of bags when uncontrolled. Defaults to 0. */
  defaultBags?: number;
  /** Called with the number of bags. */
  onBagsChange?: (bags: number) => void;
}

const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A luggage transfer row. A stepper for the number of bags that stops at zero and the maximum, the fee per bag and the limit as text, and the result in words (No luggage transfer, 2 bags moved each day, $50.00). Fees and limits are props. */
const TourLuggageRow = React.forwardRef<HTMLDivElement, TourLuggageRowProps>(({ feePerBag, limit, maxBags = 2, currency = "$", bags, defaultBags = 0, onBagsChange, className, ...props }, ref) => {
  const [n, set] = useCount(bags, defaultBags, 0, maxBags, onBagsChange);
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3", n > 0 ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="text-sm font-semibold text-foreground">Luggage transfer, {feePerBag === 0 ? "free" : `${money(feePerBag, currency)} a bag`}</p>{limit && <p className="text-xs text-muted-foreground">{limit}</p>}<p role="status" className="text-xs font-semibold text-foreground">{n === 0 ? "No luggage transfer" : `${n} ${n === 1 ? "bag" : "bags"} moved each day, ${money(n * feePerBag, currency)}`}</p></div>
      <div className="flex items-center gap-2"><button type="button" aria-label="Fewer bags" disabled={n <= 0} onClick={() => set(n - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{n}</span><button type="button" aria-label="More bags" disabled={n >= maxBags} onClick={() => set(n + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div>
    </div>
  );
});
TourLuggageRow.displayName = "TourLuggageRow";

export { TourLuggageRow };
