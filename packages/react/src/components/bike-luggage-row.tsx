"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikeLuggageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fee per bike. Zero reads as No charge. */
  bikeFee: number;
  /** Fee per extra bag. Zero reads as No charge. */
  bagFee: number;
  /** Bags included in the fare. */
  bagsIncluded?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Most of each. Defaults to 6. */
  max?: number;
  /** Controlled bikes. */
  bikes?: number;
  /** Initial bikes when uncontrolled. */
  defaultBikes?: number;
  /** Controlled bags. */
  bags?: number;
  /** Initial bags when uncontrolled. */
  defaultBags?: number;
  /** Called with the bike count. */
  onBikesChange?: (n: number) => void;
  /** Called with the bag count. */
  onBagsChange?: (n: number) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const SB = "flex h-10 w-10 items-center justify-center rounded-md border-2 border-primary text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

function Stepper({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label={`Remove one ${label}`} disabled={value <= 0} onClick={() => onChange(value - 1)} className={SB}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12" /></svg></button>
      <span aria-hidden className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{value}</span>
      <button type="button" aria-label={`Add one ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className={SB}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12M10 4v12" /></svg></button>
    </div>
  );
}

const useCount = (value: number | undefined, def: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, (n: number) => { if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A bike and luggage row. Bike and bag steppers, the fee for each, bags included in the fare, and the extras in words (1 bike, 3 bags, $9.00 in extras). Controlled or uncontrolled. Fees are props. */
const BikeLuggageRow = React.forwardRef<HTMLDivElement, BikeLuggageRowProps>(({ bikeFee, bagFee, bagsIncluded = 0, currency = "$", max = 6, bikes, defaultBikes = 0, bags, defaultBags = 0, onBikesChange, onBagsChange, className, ...props }, ref) => {
  const [b, setB] = useCount(bikes, defaultBikes, onBikesChange);
  const [g, setG] = useCount(bags, defaultBags, onBagsChange);
  const extra = Math.max(0, g - bagsIncluded);
  const total = b * bikeFee + extra * bagFee;
  const fee = (n: number) => (n === 0 ? "No charge" : `${money(n, currency)} each`);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold text-foreground">Bikes</p><p className="text-xs text-muted-foreground">{fee(bikeFee)}</p></div><Stepper label="bike" value={b} max={max} onChange={setB} /></div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold text-foreground">Bags</p><p className="text-xs text-muted-foreground">{bagsIncluded} included, then {fee(bagFee)}</p></div><Stepper label="bag" value={g} max={max} onChange={setG} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{b} {b === 1 ? "bike" : "bikes"}, {g} {g === 1 ? "bag" : "bags"}, {money(total, currency)} in extras</p>
    </div>
  );
});
BikeLuggageRow.displayName = "BikeLuggageRow";

export { BikeLuggageRow };
